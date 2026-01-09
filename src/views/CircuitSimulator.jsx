import React, { useState, useRef, useEffect } from 'react'
import './CircuitSimulator.css'

// Elektrische component types
const COMPONENT_TYPES = {
  BATTERY: 'battery',
  RESISTOR: 'resistor',
  LAMP: 'lamp',
  SWITCH: 'switch',
  LED: 'led',
  WIRE: 'wire'
}

// Standaard component eigenschappen
const DEFAULT_COMPONENTS = {
  battery: { voltage: 9, label: 'Batterij (9V)', icon: '🔋', width: 60, height: 80 },
  resistor: { resistance: 100, label: 'Weerstand (100Ω)', icon: '⚡', width: 80, height: 40 },
  lamp: { resistance: 50, label: 'Lamp', icon: '💡', width: 60, height: 60 },
  switch: { closed: false, label: 'Schakelaar', icon: '🔘', width: 60, height: 40 },
  led: { resistance: 20, label: 'LED', icon: '🔴', width: 50, height: 50 }
}

const CircuitSimulator = () => {
  const canvasRef = useRef(null)
  const [placedComponents, setPlacedComponents] = useState([])
  const [connections, setConnections] = useState([])
  const [selectedComponent, setSelectedComponent] = useState(null)
  const [draggedItem, setDraggedItem] = useState(null)
  const [connectingFrom, setConnectingFrom] = useState(null)
  const [circuitState, setCircuitState] = useState({ current: 0, isComplete: false })
  const [hoveredTerminal, setHoveredTerminal] = useState(null)

  // Bereken circuit state wanneer componenten of connecties veranderen
  useEffect(() => {
    calculateCircuit()
  }, [placedComponents, connections])

  // Teken het circuit op het canvas
  useEffect(() => {
    drawCircuit()
  }, [placedComponents, connections, hoveredTerminal, circuitState])

  const calculateCircuit = () => {
    // Zoek batterij
    const battery = placedComponents.find(c => c.type === COMPONENT_TYPES.BATTERY)
    if (!battery) {
      setCircuitState({ current: 0, isComplete: false })
      return
    }

    // Check of er een compleet circuit is (vanaf batterij + naar batterij -)
    const hasCompletePath = checkCircuitComplete(battery)

    if (!hasCompletePath) {
      setCircuitState({ current: 0, isComplete: false })
      return
    }

    // Bereken totale weerstand en stroom (Ohm's wet: I = V / R)
    const totalResistance = calculateTotalResistance()
    const current = totalResistance > 0 ? battery.voltage / totalResistance : 0

    setCircuitState({
      current,
      isComplete: true,
      voltage: battery.voltage,
      resistance: totalResistance
    })
  }

  const checkCircuitComplete = (battery) => {
    // Simpele check: zijn er connecties vanaf beide terminals van de batterij
    const batteryConnections = connections.filter(
      conn => conn.from.componentId === battery.id || conn.to.componentId === battery.id
    )

    // Voor een compleet circuit moeten beide terminals van de batterij verbonden zijn
    const hasPositiveConnection = batteryConnections.some(
      conn => (conn.from.componentId === battery.id && conn.from.terminal === 'positive') ||
              (conn.to.componentId === battery.id && conn.to.terminal === 'positive')
    )

    const hasNegativeConnection = batteryConnections.some(
      conn => (conn.from.componentId === battery.id && conn.from.terminal === 'negative') ||
              (conn.to.componentId === battery.id && conn.to.terminal === 'negative')
    )

    // Check of alle schakelaars gesloten zijn
    const switches = placedComponents.filter(c => c.type === COMPONENT_TYPES.SWITCH)
    const allSwitchesClosed = switches.every(s => s.closed)

    return hasPositiveConnection && hasNegativeConnection && allSwitchesClosed && connections.length >= 2
  }

  const calculateTotalResistance = () => {
    // Tel alle weerstanden op in serie (gesimplificeerde berekening)
    let totalResistance = 0

    placedComponents.forEach(component => {
      if (component.type === COMPONENT_TYPES.RESISTOR) {
        totalResistance += component.resistance
      } else if (component.type === COMPONENT_TYPES.LAMP) {
        totalResistance += component.resistance
      } else if (component.type === COMPONENT_TYPES.LED) {
        totalResistance += component.resistance
      }
    })

    return totalResistance || 1 // Voorkom delen door 0
  }

  const drawCircuit = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const rect = canvas.getBoundingClientRect()

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Teken grid
    drawGrid(ctx, canvas.width, canvas.height)

    // Teken connecties (draden)
    connections.forEach(conn => {
      const fromComp = placedComponents.find(c => c.id === conn.from.componentId)
      const toComp = placedComponents.find(c => c.id === conn.to.componentId)

      if (fromComp && toComp) {
        const fromPos = getTerminalPosition(fromComp, conn.from.terminal)
        const toPos = getTerminalPosition(toComp, conn.to.terminal)

        drawWire(ctx, fromPos, toPos, circuitState.isComplete)
      }
    })

    // Teken componenten
    placedComponents.forEach(component => {
      drawComponent(ctx, component, component.id === selectedComponent?.id)

      // Teken terminals
      drawTerminals(ctx, component, hoveredTerminal)
    })
  }

  const drawGrid = (ctx, width, height) => {
    ctx.strokeStyle = '#e0e0e0'
    ctx.lineWidth = 1

    const gridSize = 20

    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, height)
      ctx.stroke()
    }

    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
      ctx.stroke()
    }
  }

  const drawWire = (ctx, from, to, isActive) => {
    ctx.strokeStyle = isActive ? '#FF6B6B' : '#333'
    ctx.lineWidth = 3
    ctx.lineCap = 'round'

    // Teken animatie voor actieve stroom
    if (isActive) {
      ctx.setLineDash([10, 5])
      ctx.lineDashOffset = -Date.now() / 50 % 15
    } else {
      ctx.setLineDash([])
    }

    ctx.beginPath()
    ctx.moveTo(from.x, from.y)
    ctx.lineTo(to.x, to.y)
    ctx.stroke()

    ctx.setLineDash([])
  }

  const drawComponent = (ctx, component, isSelected) => {
    const { x, y, type } = component
    const config = DEFAULT_COMPONENTS[type]

    // Teken component achtergrond
    ctx.fillStyle = isSelected ? '#E3F2FD' : '#fff'
    ctx.strokeStyle = isSelected ? '#2196F3' : '#333'
    ctx.lineWidth = 2

    ctx.fillRect(x - config.width/2, y - config.height/2, config.width, config.height)
    ctx.strokeRect(x - config.width/2, y - config.height/2, config.width, config.height)

    // Teken component specifieke graphics
    switch (type) {
      case COMPONENT_TYPES.BATTERY:
        drawBattery(ctx, component)
        break
      case COMPONENT_TYPES.RESISTOR:
        drawResistor(ctx, component)
        break
      case COMPONENT_TYPES.LAMP:
        drawLamp(ctx, component)
        break
      case COMPONENT_TYPES.SWITCH:
        drawSwitch(ctx, component)
        break
      case COMPONENT_TYPES.LED:
        drawLED(ctx, component)
        break
    }

    // Teken label
    ctx.fillStyle = '#333'
    ctx.font = '12px Arial'
    ctx.textAlign = 'center'
    ctx.fillText(config.label, x, y + config.height/2 + 20)
  }

  const drawBattery = (ctx, component) => {
    const { x, y } = component

    // Teken batterij symbool
    ctx.strokeStyle = '#333'
    ctx.lineWidth = 2

    // Positieve terminal (lang)
    ctx.beginPath()
    ctx.moveTo(x - 15, y - 15)
    ctx.lineTo(x + 15, y - 15)
    ctx.stroke()

    // Negatieve terminal (kort)
    ctx.beginPath()
    ctx.moveTo(x - 10, y + 15)
    ctx.lineTo(x + 10, y + 15)
    ctx.stroke()

    // + en - symbolen
    ctx.font = 'bold 16px Arial'
    ctx.fillStyle = '#FF0000'
    ctx.fillText('+', x + 25, y - 10)
    ctx.fillStyle = '#0000FF'
    ctx.fillText('−', x + 25, y + 20)

    // Voltage label
    ctx.font = '14px Arial'
    ctx.fillStyle = '#333'
    ctx.fillText(`${component.voltage}V`, x, y)
  }

  const drawResistor = (ctx, component) => {
    const { x, y } = component

    // Teken zigzag patroon
    ctx.strokeStyle = '#333'
    ctx.lineWidth = 2
    ctx.beginPath()

    const startX = x - 30
    const startY = y
    const segmentWidth = 8
    const segmentHeight = 8

    ctx.moveTo(startX, startY)
    for (let i = 0; i < 7; i++) {
      ctx.lineTo(startX + i * segmentWidth, startY + (i % 2 === 0 ? -segmentHeight : segmentHeight))
    }
    ctx.lineTo(startX + 60, startY)
    ctx.stroke()

    // Weerstand waarde
    ctx.font = '12px Arial'
    ctx.fillStyle = '#333'
    ctx.fillText(`${component.resistance}Ω`, x, y - 15)
  }

  const drawLamp = (ctx, component) => {
    const { x, y } = component
    const isOn = circuitState.isComplete && circuitState.current > 0.05

    // Teken lamp cirkel
    ctx.fillStyle = isOn ? '#FFEB3B' : '#FFF9C4'
    ctx.strokeStyle = '#333'
    ctx.lineWidth = 2

    ctx.beginPath()
    ctx.arc(x, y, 20, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()

    // Gloeidraad
    if (isOn) {
      ctx.strokeStyle = '#FF6B6B'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(x - 10, y - 5)
      ctx.lineTo(x + 10, y + 5)
      ctx.moveTo(x - 10, y + 5)
      ctx.lineTo(x + 10, y - 5)
      ctx.stroke()

      // Glow effect
      ctx.shadowBlur = 20
      ctx.shadowColor = '#FFEB3B'
      ctx.fillStyle = '#FFEB3B'
      ctx.beginPath()
      ctx.arc(x, y, 20, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0
    }
  }

  const drawSwitch = (ctx, component) => {
    const { x, y, closed } = component

    // Teken schakelaar
    ctx.strokeStyle = '#333'
    ctx.lineWidth = 3

    // Linker contact
    ctx.beginPath()
    ctx.arc(x - 20, y, 4, 0, Math.PI * 2)
    ctx.fill()

    // Rechter contact
    ctx.beginPath()
    ctx.arc(x + 20, y, 4, 0, Math.PI * 2)
    ctx.fill()

    // Schakelaar arm
    ctx.beginPath()
    ctx.moveTo(x - 20, y)
    if (closed) {
      ctx.lineTo(x + 20, y)
      ctx.strokeStyle = '#4CAF50'
    } else {
      ctx.lineTo(x + 15, y - 10)
      ctx.strokeStyle = '#F44336'
    }
    ctx.stroke()

    // Status label
    ctx.font = 'bold 11px Arial'
    ctx.fillStyle = closed ? '#4CAF50' : '#F44336'
    ctx.fillText(closed ? 'AAN' : 'UIT', x, y - 20)
  }

  const drawLED = (ctx, component) => {
    const { x, y } = component
    const isOn = circuitState.isComplete && circuitState.current > 0.05

    // Teken LED driehoek
    ctx.fillStyle = isOn ? '#FF4444' : '#FFCCCC'
    ctx.strokeStyle = '#333'
    ctx.lineWidth = 2

    ctx.beginPath()
    ctx.moveTo(x, y - 15)
    ctx.lineTo(x - 15, y + 10)
    ctx.lineTo(x + 15, y + 10)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()

    // Glow effect wanneer aan
    if (isOn) {
      ctx.shadowBlur = 15
      ctx.shadowColor = '#FF0000'
      ctx.fillStyle = '#FF0000'
      ctx.beginPath()
      ctx.moveTo(x, y - 15)
      ctx.lineTo(x - 15, y + 10)
      ctx.lineTo(x + 15, y + 10)
      ctx.closePath()
      ctx.fill()
      ctx.shadowBlur = 0
    }
  }

  const drawTerminals = (ctx, component, hovered) => {
    const terminals = getComponentTerminals(component)

    terminals.forEach(terminal => {
      const pos = getTerminalPosition(component, terminal.name)
      const isHovered = hovered?.componentId === component.id && hovered?.terminal === terminal.name

      ctx.fillStyle = isHovered ? '#FF6B6B' : '#2196F3'
      ctx.beginPath()
      ctx.arc(pos.x, pos.y, isHovered ? 6 : 4, 0, Math.PI * 2)
      ctx.fill()

      if (isHovered) {
        ctx.strokeStyle = '#FF6B6B'
        ctx.lineWidth = 2
        ctx.stroke()
      }
    })
  }

  const getComponentTerminals = (component) => {
    switch (component.type) {
      case COMPONENT_TYPES.BATTERY:
        return [
          { name: 'positive', label: '+' },
          { name: 'negative', label: '-' }
        ]
      default:
        return [
          { name: 'left', label: 'L' },
          { name: 'right', label: 'R' }
        ]
    }
  }

  const getTerminalPosition = (component, terminalName) => {
    const { x, y, type } = component
    const config = DEFAULT_COMPONENTS[type]

    switch (terminalName) {
      case 'positive':
      case 'left':
        return { x: x - config.width/2, y }
      case 'negative':
      case 'right':
        return { x: x + config.width/2, y }
      default:
        return { x, y }
    }
  }

  // Event handlers
  const handleDragStart = (type) => {
    setDraggedItem(type)
  }

  const handleCanvasDragOver = (e) => {
    e.preventDefault()
  }

  const handleCanvasDrop = (e) => {
    e.preventDefault()

    if (!draggedItem) return

    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newComponent = {
      id: Date.now(),
      type: draggedItem,
      x,
      y,
      ...DEFAULT_COMPONENTS[draggedItem]
    }

    setPlacedComponents([...placedComponents, newComponent])
    setDraggedItem(null)
  }

  const handleCanvasClick = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // Check of een component is geklikt
    const clickedComponent = placedComponents.find(component => {
      const config = DEFAULT_COMPONENTS[component.type]
      return x >= component.x - config.width/2 &&
             x <= component.x + config.width/2 &&
             y >= component.y - config.height/2 &&
             y <= component.y + config.height/2
    })

    if (clickedComponent) {
      setSelectedComponent(clickedComponent)

      // Toggle schakelaar
      if (clickedComponent.type === COMPONENT_TYPES.SWITCH) {
        setPlacedComponents(placedComponents.map(c =>
          c.id === clickedComponent.id ? { ...c, closed: !c.closed } : c
        ))
      }
      return
    }

    // Check of een terminal is geklikt voor verbinding
    const clickedTerminal = findTerminalAtPosition(x, y)
    if (clickedTerminal) {
      if (!connectingFrom) {
        setConnectingFrom(clickedTerminal)
      } else {
        // Maak verbinding
        if (connectingFrom.componentId !== clickedTerminal.componentId) {
          setConnections([...connections, {
            id: Date.now(),
            from: connectingFrom,
            to: clickedTerminal
          }])
        }
        setConnectingFrom(null)
      }
      return
    }

    setSelectedComponent(null)
    setConnectingFrom(null)
  }

  const handleCanvasMouseMove = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const terminal = findTerminalAtPosition(x, y)
    setHoveredTerminal(terminal)
  }

  const findTerminalAtPosition = (x, y) => {
    for (const component of placedComponents) {
      const terminals = getComponentTerminals(component)

      for (const terminal of terminals) {
        const pos = getTerminalPosition(component, terminal.name)
        const distance = Math.sqrt((x - pos.x) ** 2 + (y - pos.y) ** 2)

        if (distance <= 8) {
          return {
            componentId: component.id,
            terminal: terminal.name
          }
        }
      }
    }
    return null
  }

  const handleDeleteComponent = () => {
    if (!selectedComponent) return

    setPlacedComponents(placedComponents.filter(c => c.id !== selectedComponent.id))
    setConnections(connections.filter(
      conn => conn.from.componentId !== selectedComponent.id &&
              conn.to.componentId !== selectedComponent.id
    ))
    setSelectedComponent(null)
  }

  const handleClearCircuit = () => {
    setPlacedComponents([])
    setConnections([])
    setSelectedComponent(null)
    setConnectingFrom(null)
  }

  return (
    <div className="circuit-simulator">
      <div className="circuit-simulator__header">
        <h1>⚡ Elektrisch Circuit Simulator</h1>
        <p>Sleep componenten naar het canvas en klik op terminals om verbindingen te maken</p>
      </div>

      <div className="circuit-simulator__main">
        <div className="circuit-simulator__toolbar">
          <h3>Componenten</h3>
          <div className="component-palette">
            {Object.entries(DEFAULT_COMPONENTS).map(([type, config]) => (
              <div
                key={type}
                className="component-item"
                draggable
                onDragStart={() => handleDragStart(type)}
              >
                <div className="component-item__icon">{config.icon}</div>
                <div className="component-item__label">{config.label}</div>
              </div>
            ))}
          </div>

          <div className="circuit-info">
            <h3>Circuit Info</h3>
            <div className="info-item">
              <span>Status:</span>
              <strong className={circuitState.isComplete ? 'status-active' : 'status-inactive'}>
                {circuitState.isComplete ? '✓ Compleet' : '✗ Incompleet'}
              </strong>
            </div>
            {circuitState.isComplete && (
              <>
                <div className="info-item">
                  <span>Spanning:</span>
                  <strong>{circuitState.voltage?.toFixed(1)}V</strong>
                </div>
                <div className="info-item">
                  <span>Weerstand:</span>
                  <strong>{circuitState.resistance?.toFixed(1)}Ω</strong>
                </div>
                <div className="info-item">
                  <span>Stroom:</span>
                  <strong>{(circuitState.current * 1000).toFixed(1)}mA</strong>
                </div>
              </>
            )}
          </div>

          <div className="circuit-actions">
            <button
              onClick={handleDeleteComponent}
              disabled={!selectedComponent}
              className="btn btn-danger"
            >
              🗑️ Verwijder geselecteerd
            </button>
            <button
              onClick={handleClearCircuit}
              className="btn btn-warning"
            >
              🔄 Wis alles
            </button>
          </div>

          <div className="circuit-help">
            <h4>📘 Instructies</h4>
            <ul>
              <li>Sleep componenten naar het canvas</li>
              <li>Klik op blauwe terminals om te verbinden</li>
              <li>Klik op schakelaars om aan/uit te zetten</li>
              <li>Selecteer component en klik verwijder</li>
            </ul>
          </div>
        </div>

        <div className="circuit-simulator__canvas-container">
          <canvas
            ref={canvasRef}
            width={900}
            height={600}
            className="circuit-canvas"
            onClick={handleCanvasClick}
            onMouseMove={handleCanvasMouseMove}
            onDragOver={handleCanvasDragOver}
            onDrop={handleCanvasDrop}
          />

          {connectingFrom && (
            <div className="connection-mode">
              Verbindingsmodus actief - Klik op een andere terminal
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CircuitSimulator

import { Button, ButtonGroup } from 'react-bootstrap'
import { FiMinus, FiPlus } from 'react-icons/fi'

export default function IncrementDecrement({ quantity, onIncrement, onDecrement }) {
  return (
    <ButtonGroup size="sm">
      <Button variant="outline-secondary" onClick={onDecrement} aria-label="Уменьшить">
        <FiMinus />
      </Button>
      <Button variant="light" disabled className="px-3 fw-bold">
        {quantity}
      </Button>
      <Button variant="outline-primary" onClick={onIncrement} aria-label="Увеличить">
        <FiPlus />
      </Button>
    </ButtonGroup>
  )
}

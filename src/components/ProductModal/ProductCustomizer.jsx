import { useMemo, useState } from 'react'
import { Button, Form, Modal } from 'react-bootstrap'
import {
  ADDON_OPTIONS,
  SIZE_OPTIONS,
  calcItemPrice,
  formatPrice,
} from '../../data/menu'
import { useCart } from '../../context/CartContext'

function labelAddons(addonIds) {
  return addonIds
    .map((id) => ADDON_OPTIONS.find((a) => a.id === id)?.label)
    .filter(Boolean)
    .join(', ')
}

function labelSize(sizeId) {
  return SIZE_OPTIONS.find((s) => s.id === sizeId)?.label ?? ''
}

export default function ProductCustomizer({ item, show, onHide }) {
  const { addItem } = useCart()
  const [sizeId, setSizeId] = useState('small')
  const [addonIds, setAddonIds] = useState([])

  const unitPrice = useMemo(() => {
    if (!item) return 0
    return calcItemPrice(item.price, sizeId, addonIds)
  }, [item, sizeId, addonIds])

  if (!item) return null

  const toggleAddon = (id) => {
    setAddonIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  const handleAdd = () => {
    addItem({
      productId: item.id,
      name: item.name,
      image: item.image,
      sizeId,
      sizeLabel: labelSize(sizeId),
      addonIds: [...addonIds],
      addonLabels: labelAddons(addonIds),
      unitPrice,
    })
    onHide()
    setSizeId('small')
    setAddonIds([])
  }

  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title className="display-font">{item.name}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <img
          src={item.image}
          alt={item.name}
          className="w-100 rounded-3 mb-3"
          style={{ maxHeight: 280, objectFit: 'cover' }}
          referrerPolicy="no-referrer"
        />
        <p className="text-muted">{item.description}</p>
        <p className="fw-bold text-primary-custom mb-4">
          Базовая цена: {formatPrice(item.price)}
        </p>

        <Form.Group className="mb-4">
          <Form.Label className="fw-semibold">Размер</Form.Label>
          {SIZE_OPTIONS.map((size) => (
            <Form.Check
              key={size.id}
              type="radio"
              name="size"
              id={`size-${size.id}`}
              label={
                size.extra > 0
                  ? `${size.label} (+${size.extra} ₸)`
                  : size.label
              }
              checked={sizeId === size.id}
              onChange={() => setSizeId(size.id)}
            />
          ))}
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label className="fw-semibold">Добавки</Form.Label>
          {ADDON_OPTIONS.map((addon) => (
            <Form.Check
              key={addon.id}
              type="checkbox"
              id={`addon-${addon.id}`}
              label={
                addon.extra > 0
                  ? `${addon.label} (+${addon.extra} ₸)`
                  : addon.label
              }
              checked={addonIds.includes(addon.id)}
              onChange={() => toggleAddon(addon.id)}
            />
          ))}
        </Form.Group>

        <div className="d-flex justify-content-between align-items-center border-top pt-3">
          <span className="h5 mb-0">Итого:</span>
          <span className="h4 text-primary-custom fw-bold mb-0">
            {formatPrice(unitPrice)}
          </span>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-secondary" onClick={onHide}>
          Отмена
        </Button>
        <Button variant="primary" onClick={handleAdd}>
          Добавить в корзину за {formatPrice(unitPrice)}
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

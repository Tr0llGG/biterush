import { useEffect, useMemo } from 'react'
import { MapContainer, Marker, Polygon, Popup, TileLayer } from 'react-leaflet'
import L from 'leaflet'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

const RESTAURANT = [43.238949, 76.945465]

const FREE_ZONE = [
  [43.245, 76.935],
  [43.252, 76.955],
  [43.238, 76.968],
  [43.225, 76.958],
  [43.228, 76.938],
]

const PAID_ZONE = [
  [43.255, 76.92],
  [43.265, 76.96],
  [43.248, 76.985],
  [43.218, 76.975],
  [43.215, 76.925],
]

function createRestaurantIcon() {
  return new L.Icon({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  })
}

export default function DeliveryZonesMap() {
  const restaurantIcon = useMemo(() => createRestaurantIcon(), [])

  useEffect(() => {
    delete L.Icon.Default.prototype._getIconUrl
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: markerIcon2x,
      iconUrl: markerIcon,
      shadowUrl: markerShadow,
    })
  }, [])

  return (
    <MapContainer
      center={RESTAURANT}
      zoom={13}
      scrollWheelZoom={false}
      className="delivery-map"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Polygon
        positions={PAID_ZONE}
        pathOptions={{ color: '#FFC107', fillColor: '#FFC107', fillOpacity: 0.25 }}
      >
        <Popup>Доставка 500 ₸</Popup>
      </Polygon>
      <Polygon
        positions={FREE_ZONE}
        pathOptions={{ color: '#28a745', fillColor: '#28a745', fillOpacity: 0.35 }}
      >
        <Popup>Доставка бесплатно</Popup>
      </Polygon>
      <Marker position={RESTAURANT} icon={restaurantIcon}>
        <Popup>
          <strong>BiteRush Kitchen</strong>
          <br />
          ул. Достык, 120
        </Popup>
      </Marker>
    </MapContainer>
  )
}

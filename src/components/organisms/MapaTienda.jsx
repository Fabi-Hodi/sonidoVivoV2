import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import iconoMarcador from 'leaflet/dist/images/marker-icon.png';
import iconoMarcador2x from 'leaflet/dist/images/marker-icon-2x.png';
import sombraMarcador from 'leaflet/dist/images/marker-shadow.png';
import { NEGOCIO, enlaceComoLlegar } from '../../data/negocio';

L.Icon.Default.mergeOptions({
    iconUrl: iconoMarcador,
    iconRetinaUrl: iconoMarcador2x,
    shadowUrl: sombraMarcador,
});

function MapaTienda() {
    return (
        <div id="mapa">
            <MapContainer
                center={NEGOCIO.centro}
                zoom={14}
                scrollWheelZoom={false}
                style={{ height: '22rem', width: '100%', borderRadius: '0.5rem' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {NEGOCIO.puntos.map((punto) => (
                    <Marker key={punto.id} position={punto.posicion}>
                        <Popup>
                            <strong>{punto.nombre}</strong>
                            <br />
                            {punto.descripcion}
                            <br />
                            <a href={enlaceComoLlegar(punto.posicion)} target="_blank" rel="noreferrer">
                                Cómo llegar
                            </a>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}

export default MapaTienda;
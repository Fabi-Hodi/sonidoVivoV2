import Container from 'react-bootstrap/Container';
import { Link, useParams } from 'react-router-dom';
import { PlantillaPublica } from '../components/templates/PlantillaPublica';
import { ENTRADAS_BLOG, formatearFechaBlog } from '../data/blog';

function BlogDetalle() {
    const { slug } = useParams();
    const entrada = ENTRADAS_BLOG.find((e) => e.slug === slug);

    if (!entrada) {
        return (
            <PlantillaPublica>
                <Container className="my-5 text-center">
                    <h1 className="titulo-seccion fs-2">No encontramos esa entrada</h1>
                    <Link to="/blog" className="btn btn-warning mt-3">Volver al blog</Link>
                </Container>
            </PlantillaPublica>
        );
    }

    return (
        <PlantillaPublica>
            <Container className="my-5" style={{ maxWidth: '48rem' }}>
                <article className="panel-oscuro rounded p-4">
                    <small className="text-muted">{formatearFechaBlog(entrada.fecha)}</small>
                    <h1 className="titulo-seccion fs-2 mb-3">{entrada.titulo}</h1>
                    {entrada.contenido.map((parrafo, i) => (
                        <p key={i}>{parrafo}</p>
                    ))}
                    <Link to="/blog" className="btn btn-outline-light">Volver al blog</Link>
                </article>
            </Container>
        </PlantillaPublica>
    );
}

export default BlogDetalle;
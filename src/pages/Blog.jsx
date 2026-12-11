import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Link } from 'react-router-dom';
import { PlantillaPublica } from '../components/templates/PlantillaPublica';
import { ENTRADAS_BLOG, formatearFechaBlog } from '../data/blog';

function Blog() {
    return (
        <PlantillaPublica>
            <Container className="my-5">
                <h1 className="titulo-seccion fs-2 mb-4">Blog</h1>

                <Row className="g-4">
                    {ENTRADAS_BLOG.map((entrada) => (
                        <Col md={6} lg={4} key={entrada.slug}>
                            <article className="panel-oscuro rounded p-4 h-100 d-flex flex-column">
                                <small className="text-muted">{formatearFechaBlog(entrada.fecha)}</small>
                                <h2 className="fs-5 mt-1">{entrada.titulo}</h2>
                                <p className="flex-grow-1">{entrada.resumen}</p>
                                <Link to={`/blog/${entrada.slug}`} className="btn btn-warning align-self-start">
                                    Leer más
                                </Link>
                            </article>
                        </Col>
                    ))}
                </Row>
            </Container>
        </PlantillaPublica>
    );
}

export default Blog;
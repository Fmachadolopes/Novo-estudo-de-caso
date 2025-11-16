import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Spinner } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function Detalhes() {
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    async function fetchProduto() {
      setLoading(true);
      try {
        const response = await axios.get(`https://proweb.leoproti.com.br/produtos/${id}`);
        setProduto(response.data);
      } catch (error) {
        console.error("Erro ao buscar produto:", error);
      }
      setLoading(false);
    }
    fetchProduto();
  }, [id]);

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    );
  }

  if (!produto) {
    return (
      <Container className="text-center mt-5">
        <h2>Produto não encontrado.</h2>
        <Button as={Link} to="/" variant="primary">Voltar para Home</Button>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Row>
        <Col md={6}>
          <Card.Img variant="top" src={produto.imagem} />
        </Col>
        <Col md={6}>
          <h2>{produto.nome}</h2>
          <p>{produto.descricao}</p>
          <h4>R$ {parseFloat(produto.preco).toFixed(2)}</h4>
          <Button as={Link} to="/" variant="secondary">Voltar</Button>
        </Col>
      </Row>
    </Container>
  );
}

export default Detalhes;
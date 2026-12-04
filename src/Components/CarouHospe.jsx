import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Container from "react-bootstrap/Container";
import Carousel from "react-bootstrap/Carousel";
import Image from "react-bootstrap/Image";

function CarouHospe() {
  return (
    <Container fluid className="Carrossel" id="Hospe">
      <div className="Carrossel Cartão BackColor">
        <Row className="CarroTextDiv">
          <h3 className="CarroHeader FocusIn">Hospedagem</h3>
          <h6 className="CarroText FocusInDaley">
            Fuja da rotina e mergulhe em um refúgio perfeito: desfrute de
            conforto, tranquilidade e hospitalidade excepcionais em nossa
            acolhedora hospedagem.
          </h6>
        </Row>
        <Container className="FocusInDaley">
          <Row>
            <Col>
              <Carousel fade className="LeftLessGap">
                <Carousel.Item
                  className="d-flex justify-content-center"
                  interval={2500}
                >
                  <Image
                    className="d-flex CarrosselItem"
                    src="/img/Hospedagem/hospedagem1.jpg"
                    alt="Hospedagem do Santa Rita Gigantes, foto 1"
                  />
                </Carousel.Item>
                <Carousel.Item
                  className="d-flex justify-content-center"
                  interval={2500}
                >
                  <Image
                    className="d-flex CarrosselItem"
                    src="/img/Hospedagem/hospedagem2.jpg"
                    alt="Hospedagem do Santa Rita Gigantes, foto 2"
                  />
                </Carousel.Item>
                <Carousel.Item
                  className="d-flex justify-content-center"
                  interval={2500}
                >
                  <Image
                    className="d-flex CarrosselItem"
                    src="/img/Hospedagem/hospedagem7.jpg"
                    alt="Hospedagem do Santa Rita Gigantes, foto 7"
                  />
                </Carousel.Item>
                <Carousel.Item
                  className="d-flex justify-content-center"
                  interval={2500}
                >
                  <Image
                    className="d-flex CarrosselItem"
                    src="/img/Hospedagem/hospedagem8.jpg"
                    alt="Hospedagem do Santa Rita Gigantes, foto 8"
                  />
                </Carousel.Item>
              </Carousel>
            </Col>

            <Col>
              <Carousel fade>
                <Carousel.Item
                  className="d-flex justify-content-center"
                  interval={2500}
                >
                  <Image
                    className="d-flex CarrosselItem"
                    src="/img/Hospedagem/hospedagem3.jpg"
                    alt="Hospedagem do Santa Rita Gigantes, foto 3"
                  />
                </Carousel.Item>
                <Carousel.Item
                  className="d-flex justify-content-center"
                  interval={2500}
                >
                  <Image
                    className="d-flex CarrosselItem"
                    src="/img/Hospedagem/hospedagem4.jpg"
                    alt="Hospedagem do Santa Rita Gigantes, foto 4"
                  />
                </Carousel.Item>
                <Carousel.Item
                  className="d-flex justify-content-center"
                  interval={2500}
                >
                  <Image
                    className="d-flex CarrosselItem"
                    src="/img/Hospedagem/hospedagem9.jpg"
                    alt="Hospedagem do Santa Rita Gigantes, foto 9"
                  />
                </Carousel.Item>
                <Carousel.Item
                  className="d-flex justify-content-center"
                  interval={2500}
                >
                  <Image
                    className="d-flex CarrosselItem"
                    src="/img/Hospedagem/hospedagem10.jpg"
                    alt="Hospedagem do Santa Rita Gigantes, foto 10"
                  />
                </Carousel.Item>
              </Carousel>
            </Col>

            <Col>
              <Carousel fade className="RightLessGap">
                <Carousel.Item
                  className="d-flex justify-content-center"
                  interval={2500}
                >
                  <Image
                    className="d-flex CarrosselItem"
                    src="/img/Hospedagem/hospedagem5.jpg"
                    alt="Hospedagem do Santa Rita Gigantes, foto 5"
                  />
                </Carousel.Item>
                <Carousel.Item
                  className="d-flex justify-content-center"
                  interval={2500}
                >
                  <Image
                    className="d-flex CarrosselItem"
                    src="/img/Hospedagem/hospedagem6.jpg"
                    alt="Hospedagem do Santa Rita Gigantes, foto 6"
                  />
                </Carousel.Item>
                <Carousel.Item
                  className="d-flex justify-content-center"
                  interval={2500}
                >
                  <Image
                    className="d-flex CarrosselItem"
                    src="/img/Hospedagem/hospedagem11.jpg"
                    alt="Hospedagem do Santa Rita Gigantes, foto 11"
                  />
                </Carousel.Item>
                <Carousel.Item
                  className="d-flex justify-content-center"
                  interval={2500}
                >
                  <Image
                    className="d-flex CarrosselItem"
                    src="/img/Hospedagem/hospedagem12.jpg"
                    alt="Hospedagem do Santa Rita Gigantes, foto 12"
                  />
                </Carousel.Item>
              </Carousel>
            </Col>
          </Row>
        </Container>
      </div>
    </Container>
  );
}

export default CarouHospe;

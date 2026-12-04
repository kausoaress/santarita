import Container from "react-bootstrap/Container";
import Image from "react-bootstrap/Image";

function InstaFotos() {
  return (
    <div className="FontFamily" id="Fotos">
      <Container fluid className="GapVert Centro FocusInDaley">
        <div className="NoGap">
          <Image
            className="IMGSocial"
            src="/img/pesqueiro01.png"
            alt="Foto 1 do Pesqueiro Santa Rita Gigantes"
          />
        </div>
        <div className="NoGap">
          <Image
            className="IMGSocial"
            src="/img/pesqueiro02.png"
            alt="Foto 2 do Pesqueiro Santa Rita Gigantes"
          />
        </div>
        <div className="NoGap">
          <Image
            className="IMGSocial"
            src="/img/pesqueiro03.png"
            alt="Foto 3 do Pesqueiro Santa Rita Gigantes"
          />
        </div>
        <div className="NoGap">
          <Image
            className="IMGSocial"
            src="/img/pesqueiro04.png"
            alt="Foto 4 do Pesqueiro Santa Rita Gigantes"
          />
        </div>
      </Container>
    </div>
  );
}

export default InstaFotos;

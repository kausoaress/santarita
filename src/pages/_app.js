import "@/styles/globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Head from "next/head";

const App = ({ Component, pageProps }) => (
  <>
    <Head>
      <title>Pesqueiro Santa Rita Gigantes | Bragança Paulista</title>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="description" content="Pesqueiro, restaurante e hospedagem em Bragança Paulista (SP). Aberto todos os dias, das 07:00 às 17:00." />

    </Head>
    <Component {...pageProps} />
  </>
);

export default App;

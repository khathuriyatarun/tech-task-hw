import HeroBanner from "./components/sections/HeroBanner";
import ClientCard from "./components/common/ClientCard";
import ClientNote from "./components/common/ClientNote";
import ClientQuote from "./components/sections/ClientQuote";
import ClientList from "./components/sections/ClientList";
import Form from "./components/sections/Form";

import { CLIENT_CARDS } from "./data/clientCards";
import { CLIENT_NOTES } from "./data/clientNotes";

export default function Home() {
  return (
    <main>
      <HeroBanner />

      <ClientCard data={CLIENT_CARDS.first} />

      <ClientNote {...CLIENT_NOTES.first} />

      <ClientCard data={CLIENT_CARDS.second} />

      <ClientNote {...CLIENT_NOTES.second} />

      <ClientCard data={CLIENT_CARDS.third} />

      <ClientQuote />

      <ClientCard data={CLIENT_CARDS.fourth} />

      <ClientList />

      <Form />
    </main>
  );
}

import s from "./Dashboard.module.css";

import Hero from "./Hero";
import { ShoppingCartIcon } from "@phosphor-icons/react";
import cerpenPdf from "../../assets/files/cerpen.pdf";
import Nav from "../../components/layouts/Nav";
import Katalog from "./Katalog";
import { InstagramLogoIcon } from "@phosphor-icons/react/dist/ssr";

export default function Dashboard() {
  return (
    <div className={s.dashboard}>
      <Nav
        left={<InstagramLogoIcon size={28} weight="duotone"/>}
        leftAct="https://bivanoid.vercel.app/www.instagram.ayst7sdijie.saa_clovis"
        title="Bynna's Shop"
        right={<ShoppingCartIcon size={24} weight="duotone"/>}
        rightAct="/keranjang"
      />
      <Hero />
      <Katalog />
      <a
        href={cerpenPdf}
        download="cerpen.pdf"
        className={s.file}
      >
        <div className={`${s.img} ${s.fileIcon}`}>
          
        </div>
        <div className={s.con_text}>
          <p>
            gatau
          </p>
        </div>
      </a>
    </div>
  );
}

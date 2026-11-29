"use client";

import { FiDownload, FiEye } from "react-icons/fi";
import Container from "../layout/Container";
import MenuLinks from "./MenuLinks";

const CV_URL =
  "https://res.cloudinary.com/dmj12lefm/image/upload/v1774194226/CV-LaurenAricaGuerrero.pdf";

interface MenuMobileProps {
  isOpen: boolean;
  onClose: () => void;
}

const MenuMobile = ({ isOpen, onClose }: MenuMobileProps) => {
  if (!isOpen) return null;

  return (
    <div className="mt-3 md:hidden">
      <Container>
        <div className="capsula-nav-flotante rounded-2xl p-5 flex flex-col gap-3 animar-entrada-1">
          <MenuLinks
            onClick={onClose}
            variant="mobile"
            className="flex flex-col gap-1"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="boton-interactivo boton-pildora-magico inline-flex items-center justify-center gap-2 h-11 rounded-full font-semibold text-sm"
            >
              <FiEye className="w-4 h-4" />
              <span>Ver CV</span>
            </a>

            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              download="CV-LaurenAricaGuerrero.pdf"
              onClick={onClose}
              className="boton-interactivo boton-secundario-taste inline-flex items-center justify-center gap-2 h-11 rounded-full font-semibold text-sm border border-background/15 dark:border-foreground/15 text-background dark:text-foreground"
            >
              <FiDownload className="w-4 h-4 text-status" />
              <span>Descargar PDF</span>
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default MenuMobile;

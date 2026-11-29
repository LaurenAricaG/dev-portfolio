import { MenuItem } from "@/types/header.type";
import { FiEdit } from "react-icons/fi";
import { TbBriefcase2, TbGridDots } from "react-icons/tb";
import { MdOutlineMarkEmailUnread } from "react-icons/md";

export const menuItems: MenuItem[] = [
  {
    id: "hero",
    icon: TbGridDots,
    label: "Inicio",
    path: "/",
  },
  {
    id: "projects",
    icon: TbBriefcase2,
    label: "Proyectos",
    path: "/projects",
  },
  {
    id: "about",
    icon: FiEdit,
    label: "Sobre Mí",
    path: "/#about",
  },
  {
    id: "contact",
    icon: MdOutlineMarkEmailUnread,
    label: "Contacto",
    path: "/#contact",
  },
];

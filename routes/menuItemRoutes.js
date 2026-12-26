// TODO: create the router. See Part 5, endpoints 6-10.
import express from "express";
import { listMenuItems, getOneMenu, createMenu, updateMenu} from "../controllers/menuItemController.js";

const MenuItemRoute = express.Router();

MenuItemRoute.get("/", listMenuItems);
MenuItemRoute.get('/:id', getOneMenu);
MenuItemRoute.post('/', createMenu);
MenuItemRoute.patch('/:id', updateMenu);
// MenuItemRoute.delete('/:id'), deleteMenu;

export default MenuItemRoute;

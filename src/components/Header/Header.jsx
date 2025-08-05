import React from "react";
import "./Header.scss";

const Header = () => {
  return (
      <header className="app-header">
        <h1>Мое Todo Приложение</h1>
        <nav>
          <a href="#todos">Задачи</a>
          <a href="#admin">Админ</a>
        </nav>
      </header>
  );
};

export default Header;

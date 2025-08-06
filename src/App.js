import React from "react";
import Slider from "./components/Slider";



function App() {
  return (
    <div className="wrapper">
      <header>
        <div className="authBlock">
          <div className="socialNumbers">
            <img width={15} height={15} src="/whatsapp-svgrepo-com.svg" alt="whatsAppLogo" />
            <a href="wdasdasd.com">+996502270699</a>
          </div>
          <div className="socialLinks">
            <a href="https://t.me/avtoBazarOsh3222">Присоединиться в телеграм</a>
          </div>
        </div>
        <div className="header">
          <div className="logoPlace">
            <img width={75} height={75} src="/images/logo-png.svg" alt="Логотип авторынка" />
          </div>
          <ul className="headLinks">
            <li><a href="#">Главная страница</a></li>
            <li><a href="#">Поиск автомбилей</a></li>
            <li><a href="#">VIP объявления</a></li>
            <li><a href="#">Подать объявления</a></li>
            <li><a href="#">Мои избранные</a></li>
            <li><a href="#">Автомастера и запчасти</a></li>
          </ul> 
          <div className="searchPlace">
            <input type="text" placeholder="Поиск..." />
            <button type="button">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
          </div>
        </div>
      </header>
      <section className="slideBlock">

        <Slider />


      </section>
    </div>
  );
}

export default App;

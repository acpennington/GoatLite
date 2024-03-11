import * as React from "react";
import "./cards.css";

export default function Cards() {
   return (
      <div class="card-group" data-index="0" data-status="active">
         <div class="little-card card" style={{ backgroundImage: 'url("/heroarts/thousandeyesrestrict.png")' }}></div>
         <div class="big-card card" style={{ backgroundImage: 'url("/heroarts/blacklustersoldier.png")' }}></div>
         <div class="little-card card" style={{ backgroundImage: 'url("/heroarts/potofgreed.png")' }}></div>
         <div class="big-card card" style={{ backgroundImage: 'url("/heroarts/tsukuyomi.png")' }}></div>
         <div class="little-card card" style={{ backgroundImage: 'url("/heroarts/magicianoffaith.png")' }}></div>
         <div class="big-card card" style={{ backgroundImage: 'url("/heroarts/metamorphosis.png")' }}></div>
         <div class="little-card card" style={{ backgroundImage: 'url("/heroarts/thunderdragon.png")' }}></div>
         <div class="big-card card" style={{ backgroundImage: 'url("/heroarts/scapegoat.png")' }}></div>
      </div>
   );
}

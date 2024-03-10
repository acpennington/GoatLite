import * as React from "react";
import "./cards.css";

export default function Cards() {
   return (
      <div class="card-group" data-index="0" data-status="active">
         <div class="little-card card"></div>
         <div class="big-card card"></div>
         <div class="little-card card"></div>
         <div class="big-card card" style={{ backgroundImage: 'url("/cards/tsukuyomi.png")' }}></div>
         <div class="little-card card"></div>
         <div class="big-card card" style={{ backgroundImage: 'url("/cards/metamorphosis.png")' }}></div>
         <div class="little-card card"></div>
         <div class="big-card card" style={{ backgroundImage: 'url("/cards/scapegoat.png")' }}></div>
      </div>
   );
}

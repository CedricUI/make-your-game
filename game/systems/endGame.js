import { domElement } from '../domElements.js'
import { restartBtn } from "../utils/buttons.js"


export function endGame(condition){

    const endgame = document.getElementById('endgame')
    if (!endgame){

        const score = document.getElementById('score').textContent
        const timer = document.getElementById('timer').textContent
        
        const div = document.createElement("div")
        div.className = "endgame-overlay"
        div.id = "endgame"
        div.setAttribute("role", "dialog")
        // div.setAttribute("aria-hidden", "true")
        const popEnd = `<div class="endgame-panel" role="document">
        <div class="endgame-kicker">Fin de la partie</div>
        <h2 class="endgame-title">${condition}</h2>
        <p class="endgame-message">Tu as perdu toutes tes vies. Veux-tu recommencer ?</p>
    
        <div class="endgame-stats">
          <div class="endgame-stat">
            <span class="label">Score</span>
            <span class="value">${score}</span>
          </div>
          <div class="endgame-stat">
            <span class="label">Vies</span>
            <span class="value">0</span>
          </div>
           <div class="endgame-stat">
            <span class="label">Temps</span>
            <span class="value">${timer}</span>
          </div>

          <div>
            <table>
              <thead>
                <tr>
                  <th>Joueur</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Anthony</td>
                  <td>1200</td>
                </tr>
                <tr>
                  <td>Sarah</td>
                  <td>980</td>
                </tr>
                <tr>
                  <td>Lucas</td>
                  <td>750</td>
                </tr>
                <tr>
                  <td>Emma</td>
                  <td>640</td>
                </tr>
              </tbody>
            </table>
          </div>


        </div>
    
        <div class="endgame-actions">
          <button id="end-game-restart">Rejouer</button>
          <button class="endgame-btn secondary" id="sve">Enregistrer</button>
        </div>
      </div>`
        div.innerHTML = popEnd
        domElement.body.append(div)
    }


   let test = document.getElementById("end-game-restart")

  
    console.log("test id", test)

    restartBtn("end-game-restart")
}


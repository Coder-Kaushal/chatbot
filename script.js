
const inputText = document.querySelector("#search-text")
const botBoxBtn = document.querySelector(".cont-box")
const botAero = document.querySelector(".botaero img")
const sendBtn = document.querySelector("#send-btn")
const body = document.querySelector("body")

const url = "netlify/functions/chat.js"

const openBot = () => {
    document.querySelector(".bot-box-container").classList.add("remove")
    document.querySelector(".bot-box").classList.remove("display")
    document.querySelector(".container").classList.remove("special-cont")
}
const closeBot = () => {
    document.querySelector(".bot-box-container").classList.remove("remove")
    document.querySelector(".bot-box").classList.add("display")
    document.querySelector(".container").classList.add("special-cont")
}
const sendMessage = async () => {
  
    let promt = inputText.value.trim()
    const div = document.createElement("div")
    document.querySelector(".chat").append(div)
    
    
    div.innerHTML = `<div class="message-user">
                            <div class="message-text-user">
                                ${promt}
                            </div>
                        </div>
                      <div class="message-bot">
                          <div class="logo-bot">
                              <img src="icons8-bot-100.png" alt="">
                          </div>   
                          <div class="message-text-bot">
                            <div class="rotate">=</div>
                          </div>
                        </div>
                      `
    inputText.value = ""
    sendBtn.classList.add("send")
    inputText.style.display = "none"
    const message_text_bot = div.querySelector(".message-text-bot")
    
    const res = {
    method: "POST",
    headers: {
      "Content-Type":"application/json",
    },
    body: JSON.stringify({
      model: "gpt-5-nano",
      input: `${promt}`,
    })
  }
  
  const response = await fetch(url, res)
  const data = await response.json();
  console.log(data.output[1].content[0].text)
  div.querySelector(".rotate").style.display = "none"
  message_text_bot.innerText = data.output[1].content[0].text
  inputText.style.display = ""
  
}

const typeText = () => {
    let prom = inputText.value.trim();
    if(prom.length > 0){
        sendBtn.classList.remove("send")

    }else{
        sendBtn.classList.add("send")
    }
}


inputText.addEventListener("input", typeText)
botBoxBtn.addEventListener("click", openBot)
botAero.addEventListener("click", closeBot)
sendBtn.addEventListener("click", sendMessage)
document.addEventListener("keydown", (e) =>{
  if(e.key === "Enter" && inputText.value.trim()){
    sendMessage()
  }
})
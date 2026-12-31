const $ = selector => document.querySelector(selector)
const input = $('textarea'), output = $('article'), save = $('aside a')
const statusLine = $('[role=status]')
const md = markdownit()
md.disable('image')
const tools = [
  ['JSON','JSON formatter','Format JSON with two-space indentation. Uses JavaScript number precision.','Format','{"name":"DevKit","offline":true,"tools":5}'],
  ['Password','Password generator','Choose a length from 12 to 128 characters.','Generate','24'],
  ['QR code','QR code generator','Turn text or a link into a downloadable QR code.','Create','https://github.com/'],
  ['Markdown','Markdown editor','Preview Markdown as you type. Raw HTML and images are disabled.','Preview','# Hello, DevKit!\n\nWrite **Markdown** here.\n\n- Edit offline\n- Copy rendered text'],
  ['URL','URL component encoder','Encode a query value or decode percent escapes.','Encode','tea & coffee']
]
let active
const decode = document.createElement('button')
decode.textContent = 'Decode'
$('#run').before(decode)
function reset(){
  output.replaceChildren()
  statusLine.textContent = ''
  save.hidden = true
  $('#copy').hidden = active === 2
  output.className = active === 3 ? 'md' : ''
}
function render(reverse=false){
  reset()
  const value = input.value
  try {
    switch(active){
      case 0:
        output.textContent = JSON.stringify(JSON.parse(value),null,2)
        break
      case 1: {
        const n = Number(value)
        if(!Number.isInteger(n)||n<12||n>128) throw Error('Enter an integer from 12 to 128.')
        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
        output.textContent = Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>alphabet[b%64]).join('')
        break
      }
      case 2: {
        if(!value || new TextEncoder().encode(value).length>2000) throw Error('Enter 1 to 2,000 bytes.')
        const qr = qrcode(0,'M')
        qr.addData(value)
        qr.make()
        const image = new Image()
        image.alt = 'Generated QR code'
        image.src = save.href = qr.createDataURL(5,20)
        output.append(image)
        save.hidden = false
        break
      }
      case 3: output.innerHTML = md.render(value); break
      case 4: output.textContent = reverse ? decodeURIComponent(value) : encodeURIComponent(value)
    }
    statusLine.textContent = 'Done'
  } catch(error){statusLine.textContent = String(error)}
}
tools.forEach(([name,title,help,action,sample],index)=>{
  const button = document.createElement('button')
  button.textContent = name
  $('nav').append(button)
  button.onclick = ()=>{
    if(active===index) return
    if(active!==undefined && active!==1) tools[active][4]=input.value
    active=index
    for(const item of $('nav').children) item.setAttribute('aria-pressed',item===button)
    $('h1').textContent=title
    $('p').textContent=help
    $('#run').textContent=action
    $('#label').textContent=index===1?'Length':'Input'
    decode.hidden=index!==4
    input.value=tools[index][4]
    render()
  }
})
input.oninput=()=>active===3?render():reset()
$('#clear').onclick=()=>{input.value='';reset();input.focus()}
$('#run').onclick=()=>render()
decode.onclick=()=>render(true)
$('#copy').onclick=async()=>{
  if(!output.innerText) return
  try{await navigator.clipboard.writeText(output.innerText);statusLine.textContent='Copied'}
  catch{statusLine.textContent='Select the output and copy manually.'}
}
$('nav button').click()

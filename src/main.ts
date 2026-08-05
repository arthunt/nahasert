import './style.css'

const app = document.querySelector<HTMLElement>('#app')

if (!app) {
  throw new Error('Rakenduse juurelementi ei leitud.')
}

app.innerHTML = `
  <section class="coming-soon" aria-labelledby="page-title">
    <p class="eyebrow">Nahasert</p>
    <h1 id="page-title">Uus veebileht on valmimas.</h1>
    <p class="lead">Peagi leiad siit rohkem infot.</p>
  </section>
`


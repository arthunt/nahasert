import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const distPath = resolve('dist')
const requiredFiles = [
  'index.html',
  'tingimused.html',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  'favicon.svg',
]

for (const file of requiredFiles) {
  const filePath = resolve(distPath, file)
  if (!existsSync(filePath)) {
    throw new Error(`Buildist puudub nõutud fail: ${file}`)
  }
}

const index = readFileSync(resolve(distPath, 'index.html'), 'utf8')
const terms = readFileSync(resolve(distPath, 'tingimused.html'), 'utf8')

const requiredIndexContent = [
  'lang="et"',
  'https://www.nahasert.ee/',
  'tel:+3725074321',
  'taavi@nahasert.ee',
  '55,80',
  '17536845',
  'EE102999624',
  'AutoRepair',
  'Taavi Pallas',
]

for (const value of requiredIndexContent) {
  if (!index.includes(value)) {
    throw new Error(`Avalehe buildist puudub nõutud väärtus: ${value}`)
  }
}

const forbiddenContent = [
  'Uus veebileht on valmimas',
  'Peagi leiad siit',
  'Lorem ipsum',
  'aggregateRating',
]

for (const value of forbiddenContent) {
  if (index.includes(value)) {
    throw new Error(`Avalehel leidus keelatud või aegunud väärtus: ${value}`)
  }
}

if (!terms.includes('Pretensiooni esitamine')) {
  throw new Error('Tingimuste lehelt puudub pretensiooni esitamise osa.')
}

const jsonLdMatch = index.match(
  /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
)

if (!jsonLdMatch) {
  throw new Error('Avalehelt puudub JSON-LD.')
}

const schema = JSON.parse(jsonLdMatch[1])
if (schema['@type'] !== 'AutoRepair' || schema.telephone !== '+3725074321') {
  throw new Error('JSON-LD põhifaktid ei vasta oodatule.')
}

console.log('Nahaserti saidi buildi kontroll läbis kõik väravad.')

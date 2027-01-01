import { mkdirSync, readdirSync, writeFileSync } from 'node:fs'

mkdirSync('dist', { recursive: true })
if (readdirSync('dist').some(file => file !== '404.html')) throw new Error('Use a clean output directory for the retired site.')
writeFileSync('dist/404.html', '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="robots" content="noindex"><title>404</title><p>教程已下架。</p></html>')

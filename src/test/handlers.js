import { http, HttpResponse } from 'msw/http'
import { config } from '../app/config'
import { productDetail, productList } from './fixtures'

const url = (path) => `${config.apiBaseUrl}${path}`

export const handlers = [
  http.get(url('/api/product'), () => HttpResponse.json(productList)),

  // Como el API real, un id desconocido responde 500.
  http.get(url('/api/product/:id'), ({ params }) =>
    params.id === productDetail.id
      ? HttpResponse.json(productDetail)
      : HttpResponse.json({ message: 'An Unexpected Error Occurred', code: 0 }, { status: 500 }),
  ),

  http.post(url('/api/cart'), () => HttpResponse.json({ count: 1 })),
]

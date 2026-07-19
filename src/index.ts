import { Hono } from 'hono'

const app = new Hono()
// c => is a context obj is contains both res,req
app.post('/', async (c) => {
  const body = await c.req.json();
  console.log(body);
  console.log(c.req.header('Authorization'));
  console.log(c.req.query("param"));
  
  return c.text('Hello Hono!')
})

export default app

import { Elysia, t } from "elysia";
import { getBooks, createBook, getBook, updateBook, deleteBook, createUser, getUser } from "./model";
import { jwt } from '@elysiajs/jwt';
import { swagger } from '@elysiajs/swagger'
import { rateLimit } from 'elysia-rate-limit'



const app = new Elysia()
    .use(rateLimit({
      duration: 60 * 1000, 
      max:20,
    }))
    .onRequest(() =>{
      console.log("Request received");
    })
    .use(
        jwt({
            name: 'jwt',
            secret: process.env.JWT_SECRET || 'default_secret',
        })
    )
    .derive(async ({ jwt, cookie: { auth } }) => {
        const profile = await jwt.verify(auth.value as string);
        return {
            profile 
        }
    })
    .use(swagger())

  // app.get('/books/:id', async ({ params, status, jwt, cookie: { auth } }) => {
     
  //   const profile = await jwt.verify(auth.value as string);
  //   console.log(profile);

  //   if (!profile)
  //     return status(401, 'Unauthorized')

  //   return getBook(parseInt(params.id));
  // });

  app.guard(
        { 
            beforeHandle({ set, profile}) {
            if (!profile) {
                set.status = 401;
                return {
                    message: 'Unauthorized'
                }
            }
        }
        }, 
        (app) => app
          
          .get("/", () => getBooks())

          .get('/books/:id', async ({ params, status, profile }) => {
     
            console.log(profile);
  
            if (!profile)
              return status(401, 'Unauthorized')
  
            return getBook(parseInt(params.id));
          })

          .post("/books", ({ body, set, status }) =>{
            try{
  
              const response = createBook(body);
  
              if (response.status === "failure") {
                return status(400, 'insert incomplete')
                
              }
  
              set.status = 201;
              return {
                message: 'book created successfully'
              }
  
            } catch (error) {
              set.status = 500;
              return {
                message: 'error something wrong'
              }
            }
            
          }, {
            body: t.Object({
              name: t.String(),
              author: t.String(),
              price: t.Number()
            })
          })


          .put("/books/:id", ({ params, body, set }) => {
            
            try {  
              const bookId = parseInt(params.id);
              const response = updateBook(bookId, body);

              if (response.status === "failure") {
                set.status = 400;
                return {
                  message: 'update incomplete'
                }
              }

              set.status = 200;
              return {
                message: 'book update successfully'
              }
            } catch(error) {  
              set.status = 500;
              return {
                message: 'error something wrong'
              }
            }
            
          }, {
            body: t.Object({
              name: t.String(),
              author: t.String(),
              price: t.Number()
            })
          })
          
          .delete("/books/:id", ({ params, set }) => {
            
            try {  
              const bookId = parseInt(params.id);
              const response = deleteBook(bookId);

              if (response.status === "failure") {
                set.status = 400;
                return {
                  message: 'delete incomplete'
                }
              }

              set.status = 200;
              return {
                message: 'book deleted successfully'
              }
            } catch(error) {  
              set.status = 500;
              return {
                message: 'error something wrong'
              }
            }
            
          })
        
        )
      

  app.post("/register", async ({ body, set }) => {
    try{
      body.password = await Bun.password.hash(body.password, {
        algorithm: "bcrypt",
        cost: 4
      });

      const response = createUser(body)
      if (response.status === "failure") {
        set.status = 400;
        return {
          message: response.error
        }
      }

      return {
        message: 'user created successfully'
      };

    } catch(error) {
      
      set.status = 500;
      return {
        message: 'error something wrong'
      };

    }
  },{
    body: t.Object({
      email: t.String(),
      password: t.String()
    })
  });
  
  app.post("/login", async ({ body, set, jwt, cookie: { auth } }) => {
    try{
      
      const response = await getUser(body);

      //check login status
      if (!response.loggedIn) {
        set.status = 401;
        return {
          message: 'login failed'
        }
      }

      // create jwt token
      const value = await jwt.sign({ email: body.email })

      // set cookie
      auth.set({
            value,
            httpOnly: true,
            maxAge: 7 * 86400,
            // path: '/profile',
        })

      set.status = 200;
      return {
        message: 'login successful',
        auth: value
      };

    } catch(error) {
      set.status = 500;
      return {
        message: 'error something wrong'
      };

    }
  },{
    body: t.Object({
      email: t.String(),
      password: t.String()
    })
  });
  
  
  app.listen(8000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);

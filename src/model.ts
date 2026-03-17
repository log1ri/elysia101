import { Database } from "bun:sqlite";

const db = new Database("mydb.sqlite");

const getBooks = () => {
    try{
        // create query
        const query =  db.query("SELECT * FROM books");

        // execute query and return all data
        return query.all();

    } catch (error) {
        console.error("Error fetching books:", error);
        return [];
    }
}

const getBook = (id: number) =>{
    try{
        // create query
        const query = db.query('SELECT * FROM books WHERE id = $id;');
        
        // execute query and return data by id
        return query.get({ 
            $id: id 
        });
    } catch (error) {
        console.error("Error fetching book:", error);
        return null;
    }
}   

const createBook = (book: any) => {
    try{
        // filter book data
        if (!book.name || !book.author || !book.price) {
            throw new Error("Missing required fields");
        }

        // create query
        const query = db.query(`
            INSERT INTO books
            ('name', 'author', 'price')
            VALUES ($name, $author, $price);
        `);

        // execute query and insert data
        query.run({ 
            $name: book.name,
            $author: book.author,
            $price: book.price
        });

        return{
            status: "success",
        }

    } catch (error) {
        console.error("Error fetching book:", error);
        return{
            status: "failure",
            error
        }
    }

}

const updateBook = (id: number, book: any) => {
    try{
        
        // create query
        const query = db.query(`
            UPDATE books SET
            "name" = $name,
            "author" = $author,
            "price" = $price
            WHERE id = $id;
        `);
        
        // execute query and update data by id
        query.run({ 
            $id: id,
            $name: book.name,
            $author: book.author,
            $price: book.price
        });
        
        return{
            status: "success",
        }

    } catch (error) {
        console.error("Error fetching book:", error);
        return{
            status: "failure",
            error
        };
    }

}

const deleteBook = (id: number) => {
    try{

        // create query
        const query = db.query(`
            DELETE FROM books 
            WHERE id = $id;
        `);
        
        // execute query and delete data by id
        query.run({ 
            $id: id
        });

        return{
            status: "success",
        };

    } catch (error) {
        console.error("Error deleting book:", error);
        return{
            status: "failure",
            error
        };
    }
}

const createUser = (user: any) => {
    try{

        // create query
        const query = db.query(`
            INSERT INTO users
            ('email', 'password')
            VALUES ($email, $password);
        `);
        
        // execute query and insert data
        query.run({ 
            $email: user.email,
            $password: user.password
        });

        return{
            status: "success",
        };   

    } catch (error) {
        console.error("Error creating user:", error);
        return {
            status: "failure",
            error: error
        };
    }

}

const getUser = async (user:any) =>{
    try{

        // create query
        const query = db.query(`
            SELECT * FROM users 
            WHERE email = $email;
        `);
        
        // find user by email
        const userData: any = query.get({ 
            $email: user.email,
        });

        // check user
        if (!userData) {
            return {
                loggedIn: false,
            };
        } 
    
        // check user passwod and userData password
        const isMatch = await Bun.password.verify(user.password, userData.password);
        
        // wrong password
        if (!isMatch) {
            return {
                loggedIn: false,
            };
        } 

        return {
            loggedIn: true,
        }

    } catch (error) {
        console.error((error as Error).message);
        return {
            loggedIn: false,
        };
    }

}

export{
    getBooks,
    getBook,
    createBook,
    updateBook,
    deleteBook,
    createUser,
    getUser
}
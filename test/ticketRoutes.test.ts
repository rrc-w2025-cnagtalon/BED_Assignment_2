import request from "supertest";
import app from "../src/app";

describe('Ticket API Endpoints', () => {
    
    //get all tickets test
    it('should get all tickets with a 200 status code', async () => {
        // Arrange
        const expectedStatus = 200;

        // Act
        const response = await request(app).get('/api/v1/tickets');

        // Assert
        expect(response.status).toBe(expectedStatus);
    });

    //create a new ticket
    it('should successfully create a new ticket', async () => {
        // Arrange
        const newTicket = { 
            title: "Test", 
            description: "Testing post route", 
            priority: "high" 
        };

        // Act
        const response = await request(app).post('/api/v1/tickets').send(newTicket);

        // 3. Assert
        expect(response.status).toBe(201);
        expect(response.body.title).toBe('Test');
        expect(response.body.id).toBe(1);
    });

    it('should retrieve a single ticket by its ID', async () => {
        // Arrange
        const newTicket = { 
            title: "Test for getting this specific ticket", 
            description: "Testing Get One Ticket", 
            priority: "low" 
        };
        const setupResponse = await request(app).post('/api/v1/tickets').send(newTicket);
        const ticketId = setupResponse.body.id;

        // Act
        const response = await request(app).get(`/api/v1/tickets/${ticketId}`);

        // Assert
        expect(response.status).toBe(200);
        expect(response.body.id).toBe(2);
        expect(response.body.title).toBe("Test for getting this specific ticket");
    });

    it('should successfully create a ticket, delete, then check', async () => {
        // Arrange
        const ticketToDelete = { 
            title: "Delete this ticket", 
            description: "This ticket will be deleted", 
            priority: "low" 
        };
        const setupResponse = await request(app).post('/api/v1/tickets').send(ticketToDelete);
        const ticketId = setupResponse.body.id;

        // Act
        const response = await request(app).delete(`/api/v1/tickets/${ticketId}`);

        // Assert
        expect(response.status).toBe(204); 

        // checks that its actually gone
        const getResponse = await request(app).get(`/api/v1/tickets/${ticketId}`);
        expect(getResponse.status).toBe(404);
    });
});


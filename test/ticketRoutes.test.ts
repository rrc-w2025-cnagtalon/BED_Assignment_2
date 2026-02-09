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
});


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
});
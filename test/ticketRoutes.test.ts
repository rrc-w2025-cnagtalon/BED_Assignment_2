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

    it('should update a tickets description', async () => {
        // Arrange
        const ticketToUpdate = { 
            title: "Update Test", 
            description: "Old description", 
            priority: "medium" 
        };
        const setupResponse = await request(app).post('/api/v1/tickets').send(ticketToUpdate);
        const ticketId = setupResponse.body.id;
        const updatedData = { description: "this is the updated status" };

        // Act
        const response = await request(app).put(`/api/v1/tickets/${ticketId}`).send(updatedData);

        // Assert
        expect(response.status).toBe(200);
        expect(response.body.description).toBe("this is the updated status");
    });

    it('should calculate the urgency score of 50 for the critical priority ticket', async () => {
        // Arrange
        const criticalTicket = { 
            title: "THIS IS CRITICAL", 
            description: "crit ticket", 
            priority: "critical" 
        };
        const setup = await request(app).post('/api/v1/tickets').send(criticalTicket);
        const ticketId = setup.body.id;

        // Act
        const response = await request(app).get(`/api/v1/tickets/${ticketId}/urgency`);

        // Assert
        expect(response.status).toBe(200);
        expect(response.body.data.urgencyScore).toBe(50);
    });

    it('should calculate an urgency score of 30 for high priority ticket', async () => {
        // Arrange
        const highTicket = { 
            title: "API Lag", 
            description: "Responses are slow", 
            priority: "high" 
        };
        const setup = await request(app).post('/api/v1/tickets').send(highTicket);
        const ticketId = setup.body.id;

        // Act
        const response = await request(app).get(`/api/v1/tickets/${ticketId}/urgency`);

        // Assert
        expect(response.status).toBe(200);
        expect(response.body.data.urgencyScore).toBe(30);
    });

    it('should change urgency score to 0 because ticket status is resolved', async () => {
        // Arrange
        const ticket = { 
            title: "Ticket that is resolved", 
            description: "Resolved test", 
            priority: "critical" 
        };
        const setup = await request(app).post('/api/v1/tickets').send(ticket);
        const ticketId = setup.body.id;

        // updates the ticket's status to resolved
        await request(app).put(`/api/v1/tickets/${ticketId}`).send({ status: "resolved" });

        // Act
        const response = await request(app).get(`/api/v1/tickets/${ticketId}/urgency`);

        // Assert
        expect(response.status).toBe(200);
        expect(response.body.data.urgencyScore).toBe(0);
        expect(response.body.data.urgencyLevel).toBe("Minimal. Ticket resolved.");
    });
}); 


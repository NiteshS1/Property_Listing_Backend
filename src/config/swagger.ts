import swaggerJsdoc from 'swagger-jsdoc';
import { Config } from './index';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Property Listing API',
      version: '1.0.0',
      description:
        'REST API for property listings. Agents manage listings; home seekers browse and submit enquiries. Authenticate via JWT Bearer token.',
      contact: {
        name: 'API Support',
      },
    },
    servers: [
      {
        url: `http://localhost:${Config.PORT || 5000}`,
        description: 'Development server',
      },
    ],
    tags: [
      { name: 'Health', description: 'Server health check' },
      { name: 'Authentication', description: 'User registration and login' },
      { name: 'Properties', description: 'Property listings (public read, agent write)' },
      { name: 'Enquiries', description: 'Property enquiries from home seekers' },
    ],
    paths: {
      '/health': {
        get: {
          summary: 'Health check',
          tags: ['Health'],
          responses: {
            200: {
              description: 'Server is running',
              content: {
                'text/plain': {
                  schema: { type: 'string', example: 'Node server working fine' },
                },
              },
            },
          },
        },
      },
    },
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'JWT from POST /v1/auth/login',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'string', example: '507f1f77bcf86cd799439011' },
            first_name: { type: 'string', example: 'John' },
            last_name: { type: 'string', example: 'Doe' },
            email: { type: 'string', format: 'email', example: 'john@example.com' },
            role: {
              type: 'string',
              enum: ['agent', 'home_seeker'],
              example: 'agent',
            },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        SignupRequest: {
          type: 'object',
          required: [
            'first_name',
            'last_name',
            'email',
            'password',
            'role',
          ],
          properties: {
            first_name: { type: 'string', example: 'John' },
            last_name: { type: 'string', example: 'Doe' },
            email: {
              type: 'string',
              format: 'email',
              example: 'john@example.com',
            },
            password: {
              type: 'string',
              format: 'password',
              example: 'SecurePassword123',
            },
            role: {
              type: 'string',
              enum: ['agent', 'home_seeker'],
              description: 'agent = can manage listings; home_seeker = can submit enquiries',
              example: 'agent',
            },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'john@example.com',
            },
            password: {
              type: 'string',
              format: 'password',
              example: 'SecurePassword123',
            },
          },
        },
        Property: {
          type: 'object',
          properties: {
            id: { type: 'string', example: '507f1f77bcf86cd799439012' },
            agent_id: { type: 'string', example: '507f1f77bcf86cd799439011' },
            title: { type: 'string', example: '2BHK in Bandra' },
            description: {
              type: 'string',
              example: 'Spacious apartment near station',
            },
            location: { type: 'string', example: 'Mumbai, Bandra' },
            bhk: { type: 'integer', example: 2 },
            price: { type: 'number', example: 2500000 },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        CreatePropertyRequest: {
          type: 'object',
          required: ['title', 'description', 'location', 'bhk', 'price'],
          properties: {
            title: { type: 'string', example: '2BHK in Bandra' },
            description: {
              type: 'string',
              example: 'Spacious apartment near station',
            },
            location: { type: 'string', example: 'Mumbai, Bandra' },
            bhk: { type: 'integer', minimum: 1, example: 2 },
            price: { type: 'number', minimum: 0, example: 2500000 },
          },
        },
        UpdatePropertyRequest: {
          type: 'object',
          minProperties: 1,
          properties: {
            title: { type: 'string', example: '2BHK in Bandra West' },
            description: { type: 'string' },
            location: { type: 'string', example: 'Mumbai, Bandra West' },
            bhk: { type: 'integer', minimum: 1, example: 2 },
            price: { type: 'number', minimum: 0, example: 2400000 },
          },
        },
        Enquiry: {
          type: 'object',
          properties: {
            id: { type: 'string', example: '507f1f77bcf86cd799439013' },
            property_id: {
              type: 'string',
              example: '507f1f77bcf86cd799439012',
            },
            name: { type: 'string', example: 'Jane Seeker' },
            email: {
              type: 'string',
              format: 'email',
              example: 'jane@example.com',
            },
            phone: { type: 'string', example: '9876543210' },
            message: {
              type: 'string',
              example: 'I am interested in scheduling a visit.',
            },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        CreateEnquiryRequest: {
          type: 'object',
          required: ['property_id', 'name', 'email', 'phone', 'message'],
          properties: {
            property_id: {
              type: 'string',
              example: '507f1f77bcf86cd799439012',
            },
            name: { type: 'string', example: 'Jane Seeker' },
            email: {
              type: 'string',
              format: 'email',
              example: 'jane@example.com',
            },
            phone: { type: 'string', example: '9876543210' },
            message: {
              type: 'string',
              example: 'I am interested in this property.',
            },
          },
        },
        SuccessResponse: {
          type: 'object',
          properties: {
            statusCode: { type: 'integer', example: 200 },
            message: { type: 'string', example: 'Success' },
            data: { type: 'object', nullable: true },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            statusCode: { type: 'integer', example: 400 },
            message: { type: 'string', example: 'Bad Request' },
          },
        },
        LoginResponse: {
          type: 'object',
          properties: {
            statusCode: { type: 'integer', example: 200 },
            message: { type: 'string', example: 'User Logged in successfully' },
            data: {
              type: 'object',
              properties: {
                user: { $ref: '#/components/schemas/User' },
                token: {
                  type: 'string',
                  description: 'JWT Bearer token',
                  example: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...',
                },
              },
            },
          },
        },
      },
      responses: {
        BadRequest: {
          description: 'Validation or bad request error',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ErrorResponse' },
            },
          },
        },
        Unauthorized: {
          description: 'Missing or invalid JWT token',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ErrorResponse' },
            },
          },
        },
        Forbidden: {
          description: 'Insufficient permissions (wrong role or not owner)',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ErrorResponse' },
            },
          },
        },
        NotFound: {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ErrorResponse' },
            },
          },
        },
      },
    },
  },
  apis: ['./src/features/**/routes/*.ts', './src/config/swagger.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);

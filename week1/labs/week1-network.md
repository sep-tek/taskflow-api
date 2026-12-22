
# Week 1 Network Investigation

## 1. Introduction

This investigation explains how clients and servers communicate over a network, using the TaskFlow API as an example.

Our TaskFlow API is a Node.js HTTP server running locally on port 3000.

## 2. Client and Server Communication

A client is an application that sends requests to a server. Examples include web browsers, Postman, and mobile applications.

A server receives these requests, processes them, and sends responses.

In TaskFlow:
- Client: Browser or Postman.
- Server: Node.js HTTP server.
- Address: http://localhost:3000.

When a client requests the root route, the server returns a JSON welcome message.

## 3. DNS Resolution and Localhost

DNS (Domain Name System) translates domain names into IP addresses.

For example, DNS can translate a domain such as example.com into its corresponding IP address.

However, localhost is different. It is a special hostname that refers to the local computer, usually through the loopback address 127.0.0.1.

Our TaskFlow server uses localhost, so a public DNS lookup is not required.

## 4. TCP Connection

TCP (Transmission Control Protocol) provides reliable communication between applications.

It establishes a connection using a three-way handshake:

1. SYN: The client requests a connection.
2. SYN-ACK: The server acknowledges the request.
3. ACK: The client confirms the connection.

After establishing the connection, data can be transmitted.

## 5. HTTP Requests and Responses

HTTP (Hypertext Transfer Protocol) is an application-layer protocol used for communication between clients and servers.

For example, when visiting:

http://localhost:3000/health

The client sends an HTTP GET request.

The server processes the request and returns an HTTP response containing a status code, headers, and response body.

## 6. HTTP Methods

HTTP methods describe the action a client wants to perform.

Common methods include:

- GET: Retrieve information.
- POST: Submit or create information.
- PUT: Replace existing information.
- PATCH: Partially update information.
- DELETE: Remove information.

Our Week 1 TaskFlow server currently supports GET requests only.

## 7. HTTP Status Codes

HTTP status codes communicate the result of a request.

The TaskFlow API uses:

- 200 OK: The request was successful.
- 404 Not Found: The requested route does not exist.

For example:
- GET / returns 200.
- GET /health returns 200.
- GET /unknown returns 404.

## 8. HTTP Headers

HTTP headers provide additional information about requests and responses.

Our TaskFlow server uses:

Content-Type: application/json

This tells the client that the response body contains JSON data.

## 9. JSON Data

JSON (JavaScript Object Notation) is a lightweight format used to exchange structured data.

Example TaskFlow response:

{
  "status": "ok"
}

The server uses JSON.stringify() to convert JavaScript objects into JSON text before sending them to the client.

The client can parse the JSON response into usable data.

## 10. HTTP vs HTTPS

HTTP transfers data without providing encryption by itself.

HTTPS is the secure version of HTTP. It uses TLS (Transport Layer Security) to encrypt communication and help authenticate the server.

Our local TaskFlow server currently uses HTTP:

http://localhost:3000

It does not use HTTPS or perform a TLS handshake.

When communicating with the public JSONPlaceholder API over HTTPS, TLS protects the connection.

## 11. Practical Experiments

The following tests were performed against the local TaskFlow server:

| Request | Expected Status | Result |
|---|---|---|
| GET / | 200 | Successful |
| GET /health | 200 | Successful |
| GET /unknown | 404 | Successful |

The Fetch Todos lab also successfully retrieved five todo records from JSONPlaceholder using Node.js fetch().

## 12. Conclusion

This investigation demonstrates how clients communicate with servers through HTTP, how TCP supports reliable data transmission, and how HTTP status codes and headers describe responses.

The TaskFlow project provides practical experience with these fundamental backend networking concepts.

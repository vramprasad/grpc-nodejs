// server2.js
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const PROTO_PATH = './service.proto';
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {});
const grpcObject = grpc.loadPackageDefinition(packageDefinition);
const service = grpcObject.service;

const client = new service.Service1('localhost:50051', grpc.credentials.createInsecure());

const makeRequest = () => {
    client.getResponse({}, (error, response) => {
        if (!error) {
            console.log('Response from Server 1:', response.message);
        } else {
            console.error(error);
        }
    });
};

makeRequest();

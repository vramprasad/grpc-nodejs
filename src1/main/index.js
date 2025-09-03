const grpc = require('grpc');
const protoLoader = require('@grpc/proto-loader');
const userPackageDefinition = protoLoader.loadSync('user.proto', {});
const orderPackageDefinition = protoLoader.loadSync('order.proto', {});
const userProto = grpc.loadPackageDefinition(userPackageDefinition).UserService;
const orderProto = grpc.loadPackageDefinition(orderPackageDefinition).OrderService;

const mainClient = new grpc.Client('localhost:50051', grpc.credentials.createInsecure());
const orderClient = new grpc.Client('localhost:50052', grpc.credentials.createInsecure());

const processOrder = (call, callback) => {
  const userId = call.request.userId;

  mainClient.GetShipmentAddress({ userId }, (error, response) => {
    if (error) return callback(error);
    
    const address = response.address;
    orderClient.PlaceOrder({ userId, address }, (error, response) => {
      if (error) return callback(error);
      callback(null, { confirmation: response.confirmation });
    });
  });
};

const server = new grpc.Server();
server.addService(mainProto.service, { ProcessOrder: processOrder });
server.bind('0.0.0.0:50053', grpc.ServerCredentials.createInsecure());
console.log('Main Service running on port 50053');
server.start();

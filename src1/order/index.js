const grpc = require('grpc');
const protoLoader = require('@grpc/proto-loader');
const packageDefinition = protoLoader.loadSync('order.proto', {});
const orderProto = grpc.loadPackageDefinition(packageDefinition).OrderService;

const placeOrder = (call, callback) => {
  const { userId, address } = call.request;
  const confirmation = `Order placed for user ${userId} at ${address}`;
  callback(null, { confirmation });
};

const server = new grpc.Server();
server.addService(orderProto.service, { PlaceOrder: placeOrder });
server.bind('0.0.0.0:50052', grpc.ServerCredentials.createInsecure());
console.log('Order Service running on port 50052');
server.start();

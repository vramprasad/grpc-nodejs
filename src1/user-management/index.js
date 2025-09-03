const grpc = require('grpc');
const protoLoader = require('@grpc/proto-loader');
const packageDefinition = protoLoader.loadSync('user.proto', {});
const userProto = grpc.loadPackageDefinition(packageDefinition).UserService;

const users = {
  '1': { address: '123 Main St, Anytown, USA' },
  '2': { address: '456 Elm St, Othertown, USA' },
};

const getShipmentAddress = (call, callback) => {
  const userId = call.request.userId;
  const address = users[userId]?.address || 'Address not found';
  callback(null, { address });
};

const server = new grpc.Server();
server.addService(userProto.service, { GetShipmentAddress: getShipmentAddress });
server.bind('0.0.0.0:50051', grpc.ServerCredentials.createInsecure());
console.log('User Management Service running on port 50051');
server.start();

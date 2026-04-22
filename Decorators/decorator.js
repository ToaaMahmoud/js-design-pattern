class UserService {
  getUser(id) {
    return { id, name: 'Ahmed' }
  }
}

function Log(target, methodName, descriptor) {
  const original = descriptor.value

  descriptor.value = function(...args) {
    console.log(`${methodName} called with:`, args)
    return original.apply(this, args)
  }

  return descriptor
}


const descriptor = Object.getOwnPropertyDescriptor(UserService.prototype, 'getUser')
const newDescriptor = Log(UserService.prototype, 'getUser', descriptor)
Object.defineProperty(UserService.prototype, 'getUser', newDescriptor)

const service = new UserService()
const result = service.getUser(5)
console.log(result)
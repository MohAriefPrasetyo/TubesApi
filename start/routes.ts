import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
import '#config/mongo'
// const UsersController = () => import('#controllers/users_controller')
const AuthController = () => import('#controllers/auth_controller')
const ShoeController = () => import('#controllers/shoe_controller')

// Test route
router.get('/', async () => {
  return { message: 'RiefStore API is running', status: 'OK' }
})

// Auth routes
router.post('/auth/login', [AuthController, 'login'])
router.post('/auth/register', [AuthController, 'register'])

// Shoe CRUD routes (Protected)
router.group(() => {
  router.get('/shoes', [ShoeController, 'index'])
  router.get('/shoes/:id', [ShoeController, 'show'])
  router.post('/shoes', [ShoeController, 'store'])
  router.put('/shoes/:id', [ShoeController, 'update'])
  router.delete('/shoes/:id', [ShoeController, 'destroy'])
}).prefix('/api').use(middleware.auth())

// User routes
// router.get('/users', [UsersController, 'index'])
// router.get('/users/:id', [UsersController, 'show']).use(middleware.auth())
// router.post('/users', [UsersController, 'store'])
// router.put('/users/:id', [UsersController, 'update']).use(middleware.auth())
// router.delete('/users/:id', [UsersController, 'destroy']).use(middleware.auth())

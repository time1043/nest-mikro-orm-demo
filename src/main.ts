import { ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  // Swagger docs
  // https://docs.nestjs.com/openapi/introduction
  const config = new DocumentBuilder()
    .setTitle('todo-app')
    .setDescription('The todos API description')
    .setVersion('1.0')
    .addServer('http://localhost:3000', 'Local server')
    .addServer('https://todo-app.com', 'Production server')
    .addBearerAuth()
    .addTag('todos')
    .build()
  const documentFactory = () => SwaggerModule.createDocument(app, config)
  // // http://localhost:3000/api
  // // http://localhost:3000/api-json
  // SwaggerModule.setup('api', app, documentFactory)
  // http://localhost:3000/swagger
  // http://localhost:3000/swagger/json
  SwaggerModule.setup('swagger', app, documentFactory, {
    jsonDocumentUrl: 'swagger/json',
  })

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // filter but not reject
      forbidNonWhitelisted: true, // reject
      transform: true, // transform type with ts
      transformOptions: { enableImplicitConversion: true }, // deep transform
    }),
  )

  await app.listen(process.env.PORT ?? 3000)
}
bootstrap()

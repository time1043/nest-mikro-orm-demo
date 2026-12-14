import { ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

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

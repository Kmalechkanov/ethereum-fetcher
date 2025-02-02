import { Module } from '@nestjs/common';
import { EncryptionService } from 'src/services/encryption.service';

@Module({
  providers: [
    EncryptionService,
  ],
  exports: [
    EncryptionService,
  ]
})
export class EncryptionModule {}
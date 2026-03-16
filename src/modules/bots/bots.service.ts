import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bot } from './bot.entity';

@Injectable()
export class BotsService {
  constructor(@InjectRepository(Bot) private botsRepository: Repository<Bot>) {}

  async findAll(): Promise<Bot[]> {
    return this.botsRepository.find();
  }

  async findOne(id: string): Promise<Bot> {
    return this.botsRepository.findOneBy({ id });
  }

  async create(bot: Partial<Bot>): Promise<Bot> {
    const newBot = this.botsRepository.create(bot);
    return this.botsRepository.save(newBot);
  }

  async update(id: string, updateBot: Partial<Bot>): Promise<Bot> {
    await this.botsRepository.update(id, updateBot);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.botsRepository.delete(id);
  }
}

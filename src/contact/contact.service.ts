import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contact, ContactStatus } from '../entities/contact.entity';
import { ContactDto } from './dto/contact.dto';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(Contact)
    private contactRepository: Repository<Contact>,
  ) {}

  async submitContact(contactDto: ContactDto): Promise<{ message: string }> {
    // Check if contact with same email and subject already exists (to prevent spam)
    const existingContact = await this.contactRepository.findOne({
      where: {
        email: contactDto.email,
        subject: contactDto.subject,
      },
    });

    if (existingContact) {
      throw new BadRequestException('A contact with the same email and subject already exists');
    }

    // Create new contact
    const contact = this.contactRepository.create({
      ...contactDto,
      status: ContactStatus.NEW,
    });

    await this.contactRepository.save(contact);

    return {
      message: 'Thank you for contacting us. We will get back to you within 24 hours.',
    };
  }

  async getAllContacts(): Promise<Contact[]> {
    return this.contactRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async getContactById(id: number): Promise<Contact> {
    const contact = await this.contactRepository.findOne({ where: { id } });
    if (!contact) {
      throw new BadRequestException('Contact not found');
    }
    return contact;
  }

  async updateContactStatus(id: number, status: ContactStatus): Promise<Contact> {
    const contact = await this.getContactById(id);
    contact.status = status;
    return this.contactRepository.save(contact);
  }

  async deleteContact(id: number): Promise<{ message: string }> {
    const contact = await this.getContactById(id);
    await this.contactRepository.remove(contact);
    return { message: 'Contact deleted successfully' };
  }
}

import { Controller, Post, Body, Get, Param, Patch, Delete, HttpStatus, HttpCode, UseGuards } from '@nestjs/common';
import { ContactService } from './contact.service';
import { ContactDto } from './dto/contact.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ContactStatus } from '../entities/contact.entity';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post('submit')
  @HttpCode(HttpStatus.CREATED)
  async submitContact(@Body() contactDto: ContactDto) {
    try {
      const result = await this.contactService.submitContact(contactDto);
      return {
        success: true,
        message: result.message,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  async getAllContacts() {
    try {
      const contacts = await this.contactService.getAllContacts();
      return {
        success: true,
        contacts,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async getContactById(@Param('id') id: string) {
    try {
      const contact = await this.contactService.getContactById(+id);
      return {
        success: true,
        contact,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard)
  async updateContactStatus(
    @Param('id') id: string,
    @Body() body: { status: ContactStatus },
  ) {
    try {
      const contact = await this.contactService.updateContactStatus(+id, body.status);
      return {
        success: true,
        contact,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async deleteContact(@Param('id') id: string) {
    try {
      const result = await this.contactService.deleteContact(+id);
      return {
        success: true,
        message: result.message,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }
}

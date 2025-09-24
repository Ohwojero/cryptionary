import { Injectable, ConflictException, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { User, UserStatus } from '../entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto): Promise<{ user: User; message: string }> {
    const { email, password, confirmPassword, registrationCode, ...userData } = registerDto;

    // Check if user already exists
    const existingUser = await this.userRepository.findOne({ where: { email } });
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Validate registration code
    if (!registrationCode) {
      throw new BadRequestException('Registration code is required');
    }

    const validCodes = ['REG2024', 'CRYPTONARY', 'WELCOME123'];
    if (!validCodes.includes(registrationCode.toUpperCase())) {
      throw new BadRequestException('Invalid registration code');
    }

    // Check password confirmation (trim whitespace for comparison - same as frontend)
    console.log('DEBUG - Password comparison:');
    console.log('Original password:', JSON.stringify(password));
    console.log('Original confirmPassword:', JSON.stringify(confirmPassword));
    console.log('Password type:', typeof password);
    console.log('ConfirmPassword type:', typeof confirmPassword);

    // Handle case where confirmPassword is undefined
    if (!password || !confirmPassword) {
      console.log('DEBUG - One or both passwords are missing');
      throw new BadRequestException('Password confirmation is required');
    }

    const trimmedPassword = password.replace(/^\s+|\s+$/g, "");
    const trimmedConfirmPassword = confirmPassword.replace(/^\s+|\s+$/g, "");
    console.log('Trimmed password:', JSON.stringify(trimmedPassword));
    console.log('Trimmed confirmPassword:', JSON.stringify(trimmedConfirmPassword));

    if (trimmedPassword !== trimmedConfirmPassword) {
      console.log('DEBUG - Passwords do not match after trimming');
      throw new BadRequestException('Passwords do not match');
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    const user = this.userRepository.create({
      ...userData,
      email,
      password: hashedPassword,
      status: UserStatus.ACTIVE,
      isEmailVerified: true, // For demo purposes, auto-verify
    });

    const savedUser = await this.userRepository.save(user);

    // Generate OTP for additional security (optional)
    const otpCode = this.generateOTP();
    const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    await this.userRepository.update(savedUser.id, {
      otpCode,
      otpExpiresAt,
    });

    // TODO: Send OTP via email

    return {
      user: savedUser,
      message: 'Registration successful. Please verify your email with the OTP sent.'
    };
  }

  async login(loginDto: LoginDto): Promise<{ user: User; token: string; message: string }> {
    const { email, password } = loginDto;

    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.status === UserStatus.SUSPENDED) {
      throw new UnauthorizedException('Your account has been suspended. Please contact support.');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Check if OTP verification is required
    if (user.otpCode && user.otpExpiresAt && user.otpExpiresAt > new Date()) {
      return {
        user,
        token: '',
        message: 'OTP_REQUIRED'
      };
    }

    const token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
    });

    // Clear OTP after successful login
    await this.userRepository.update(user.id, {
      otpCode: undefined,
      otpExpiresAt: undefined,
    });

    return {
      user,
      token,
      message: 'Login successful'
    };
  }

  async verifyOTP(email: string, otpCode: string): Promise<{ user: User; token: string }> {
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    if (!user.otpCode || user.otpCode !== otpCode) {
      throw new BadRequestException('Invalid OTP code');
    }

    if (user.otpExpiresAt < new Date()) {
      throw new BadRequestException('OTP code has expired');
    }

    const token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
    });

    // Clear OTP after successful verification
    await this.userRepository.update(user.id, {
      otpCode: undefined,
      otpExpiresAt: undefined,
      isEmailVerified: true,
    });

    return { user, token };
  }

  private generateOTP(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async findById(id: number): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    return user;
  }
}

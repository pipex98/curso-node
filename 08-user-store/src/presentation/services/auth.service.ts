import { bcryptAdapter, JwtAdapter } from "../../config";
import { UserModel } from "../../data";
import { CustomError, LoginUserDto, RegisterUserDto, UserEntity } from "../../domain";


export class AuthService {

  constructor() {}

  public registerUser = async ( registerUserDto: RegisterUserDto ) => {

    const existUser = await UserModel.findOne({ email: registerUserDto.email });

    if ( existUser ) throw CustomError.badRequest('Email already exist');

    try {

      const user = new UserModel(registerUserDto);

      user.password = bcryptAdapter.hash(registerUserDto.password);

      await user.save();

      const { password, ...userEntity } = UserEntity.fromObject(user);

      const token = await JwtAdapter.generateToken({ id: user.id, email: user.email });

      if ( !token ) throw CustomError.internalServerError('Error while creating JWT');

      return {
        user: userEntity,
        token: token
      }

    } catch (error) {
      throw CustomError.internalServerError(`${error}`);
    }
  }

  public loginUser = async ( loginUserDto: LoginUserDto ) => {

    const user = await UserModel.findOne({ email: loginUserDto.email });

    if ( !user ) throw CustomError.notFound('Email not exist.');

    const isMatch = bcryptAdapter.compare(loginUserDto.password, user.password);

    if ( !isMatch ) throw CustomError.unauthorized('Password is not valid.');

    const { password, ...userEntity } = UserEntity.fromObject(user);

    const token = await JwtAdapter.generateToken({ id: user.id, email: user.email });

    if ( !token ) throw CustomError.internalServerError('Error while creating JWT');

    return {
      user: userEntity,
      token: token
    };

  };

};
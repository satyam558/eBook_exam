import bcrypt from "bcryptjs";

const plainToHash = async (password)=>{
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    // console.log(hash)
    return hash
}

export default plainToHash;
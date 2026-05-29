import mongoose, {
  type HydratedDocument,
  type InferSchemaType,
  Model,
  Schema
} from "mongoose";

const tokenSchema = new Schema(
  {
    clientIp: {
      type: String,
      required: true,
      validate: {
        validator: function (v: string) {
          return /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/.test(
            v,
          );
        },
        message: (props: any) => `${props.value} não é um IPv4 válido`,
      },
    },
    discordId: {
      type: String,
      required: true,
    },
    scriptName: {
      type: String,
      required: true,
    },
    expireDate: {
      type: Date,
      required: true,
    },
    expired: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

tokenSchema.index({ clientIp: 1, scriptName: 1 }, { unique: true });

type Token = InferSchemaType<typeof tokenSchema>;
type TokenDocument = HydratedDocument<Token>;

export const TokenModel = mongoose.model<Token, Model<Token>>(
  "Token",
  tokenSchema,
  "tokens",
);

export type { Token, TokenDocument };

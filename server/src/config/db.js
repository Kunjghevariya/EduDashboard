import "dotenv/config";

import {
  Prisma,
  PrismaClient,
} from "@prisma/client";

const assertGeneratedClientIsCurrent = () => {
  const expectedModels = {
    Course: ["teacherId"],
    Quiz: ["difficulty"],
    LessonProgress: [],
  };

  for (const [modelName, fields] of Object.entries(
    expectedModels
  )) {
    const model =
      Prisma.dmmf.datamodel.models.find(
        (candidate) => candidate.name === modelName
      );

    if (!model) {
      throw new Error(
        `Prisma Client is outdated: missing model "${modelName}". Run "npm run prisma:generate" in /server and restart the backend.`
      );
    }

    for (const fieldName of fields) {
      const hasField = model.fields.some(
        (field) => field.name === fieldName
      );

      if (!hasField) {
        throw new Error(
          `Prisma Client is outdated: model "${modelName}" is missing field "${fieldName}". Run "npm run prisma:generate" in /server and restart the backend.`
        );
      }
    }
  }
};

assertGeneratedClientIsCurrent();

const prisma = new PrismaClient();

export default prisma;

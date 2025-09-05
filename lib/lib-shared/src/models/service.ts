import mongoose from "mongoose";
import { CarpetTypes, cleaningTypeDiscriminator, ModelNames, ServiceTypes, ServiceTypesArray, VehicleTypes, type ServiceType } from "../utils/constants.js";
import { geoMongooseSchema } from "./geo.js";

export const BaseServiceMongooseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ServiceTypesArray,
        required: true
    },
    pricePerManHour: {
        type: Number,
        required: true
    },
    location: {
        type: geoMongooseSchema,
        required: true
    },
    company: {
        type: mongoose.Types.ObjectId,
        ref: ModelNames.Company,
        required: true
    }
}, {
    discriminatorKey: cleaningTypeDiscriminator
});

export const ServiceModel = mongoose.model(ModelNames.Service, BaseServiceMongooseSchema);

const HomeCleanSchema = new mongoose.Schema({
    roomCount: {
        type: Number,
        required: true
    },
    includesBathrooms: {
        type: Boolean,
        default: true
    },
    includesKitchen: {
        type: Boolean,
        default: true
    },
    deepCleaningAvailable: {
        type: Boolean,
        default: false
    }
});

// Car Cleaning Service Schema
const CarCleanSchema = new mongoose.Schema({
    vehicleTypes: [{
        type: String,
        enum: VehicleTypes,
        required: true
    }],
    includesInterior: {
        type: Boolean,
        default: true
    },
    includesExterior: {
        type: Boolean,
        default: true
    },
    waxingAvailable: {
        type: Boolean,
        default: false
    }
});

// Carpet Cleaning Service Schema
const CarpetCleanSchema = new mongoose.Schema({
    carpetTypes: [{
        type: String,
        enum: CarpetTypes,
        required: true
    }],
    steamCleaningAvailable: {
        type: Boolean,
        default: true
    },
    stainRemovalSpecialty: {
        type: Boolean,
        default: false
    },
    dryCleaningAvailable: {
        type: Boolean,
        default: false
    }
});

export const HomeCleanModel = ServiceModel.discriminator(ServiceTypes.HOME_CLEAN, HomeCleanSchema);
export const CarCleanModel = ServiceModel.discriminator(ServiceTypes.CAR_CLEAN, CarCleanSchema);
export const CarpetCleanModel = ServiceModel.discriminator(ServiceTypes.CARPET_CLEAN, CarpetCleanSchema);

export const getServiceModel = (category: ServiceType): typeof ServiceModel => {
    switch (category) {
        case ServiceTypes.HOME_CLEAN:
            return HomeCleanModel as any;
        case ServiceTypes.CAR_CLEAN:
            return CarCleanModel as any;
        case ServiceTypes.CARPET_CLEAN:
            return CarpetCleanModel as any;
        default:
            return ServiceModel as any;
    }
}
export * from "./service.zod.js";
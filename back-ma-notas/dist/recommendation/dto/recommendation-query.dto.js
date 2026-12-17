var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Transform, Type } from 'class-transformer';
import { IsEnum, IsInt, IsNumber, IsOptional, IsString, Max, MaxLength, Min, } from 'class-validator';
export const MOOD_MAX_LENGTH = 140;
export const FEEDBACK_MAX_LENGTH = 200;
export const REJECTED_TITLE_MAX_LENGTH = 200;
const normalizeText = ({ value }) => typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : value;
var RecommendationCategoryDto;
(function (RecommendationCategoryDto) {
    RecommendationCategoryDto["books"] = "books";
    RecommendationCategoryDto["movies"] = "movies";
    RecommendationCategoryDto["music"] = "music";
})(RecommendationCategoryDto || (RecommendationCategoryDto = {}));
export class RecommendationQueryDto {
    category;
    hour;
    lat;
    lon;
    mood;
    rejectedTitle;
    feedback;
}
__decorate([
    IsEnum(RecommendationCategoryDto),
    __metadata("design:type", String)
], RecommendationQueryDto.prototype, "category", void 0);
__decorate([
    Type(() => Number),
    IsInt(),
    Min(0),
    Max(23),
    __metadata("design:type", Number)
], RecommendationQueryDto.prototype, "hour", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsNumber(),
    Min(-90),
    Max(90),
    __metadata("design:type", Number)
], RecommendationQueryDto.prototype, "lat", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsNumber(),
    Min(-180),
    Max(180),
    __metadata("design:type", Number)
], RecommendationQueryDto.prototype, "lon", void 0);
__decorate([
    IsOptional(),
    Transform(normalizeText),
    IsString(),
    MaxLength(MOOD_MAX_LENGTH),
    __metadata("design:type", String)
], RecommendationQueryDto.prototype, "mood", void 0);
__decorate([
    IsOptional(),
    Transform(normalizeText),
    IsString(),
    MaxLength(REJECTED_TITLE_MAX_LENGTH),
    __metadata("design:type", String)
], RecommendationQueryDto.prototype, "rejectedTitle", void 0);
__decorate([
    IsOptional(),
    Transform(normalizeText),
    IsString(),
    MaxLength(FEEDBACK_MAX_LENGTH),
    __metadata("design:type", String)
], RecommendationQueryDto.prototype, "feedback", void 0);
//# sourceMappingURL=recommendation-query.dto.js.map
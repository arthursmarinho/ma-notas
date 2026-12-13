var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsEnum, IsString, MaxLength, MinLength } from 'class-validator';
import { MediaType } from '../../common/media.types.js';
export class GetShelfItemQueryDto {
    type;
    externalId;
}
__decorate([
    IsEnum(MediaType),
    __metadata("design:type", String)
], GetShelfItemQueryDto.prototype, "type", void 0);
__decorate([
    IsString(),
    MinLength(1),
    MaxLength(255),
    __metadata("design:type", String)
], GetShelfItemQueryDto.prototype, "externalId", void 0);
//# sourceMappingURL=get-shelf-item-query.dto.js.map
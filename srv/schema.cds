using {com.milan.bookstore as bs} from '../db/schema.cds';

service BoostoreService {
    entity Books      as projection on bs.Books;
    entity Authors    as projection on bs.Authors;
    entity Chapters   as projection on bs.Chapters;
    entity BookStatus as projection on bs.BookStatus;
}

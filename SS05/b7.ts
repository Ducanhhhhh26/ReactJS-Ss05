
class Book2 {
    private title: string;
    private author: string;
    public readonly id: number;
    constructor(title: string, author: string, id: number) {
        this.title = title;
        this.author = author;
        this.id = id;
    }
    getInfo(): string {
        return `Tiêu đề: ${this.title}, Tác giả: ${this.author}, id: ${this.id}`;
    }
    setInfo(title: string, author: string) {
        this.title = title;
        this.author = author;
    }
}

class Library2{
    private books: Book2[] = [];

    addBook(book: Book2): void {
        this.books.push(book);
    }

    showBooks(): void {
        console.log("Danh sách các quyển sách trong thư viện:");
        this.books.forEach((book, idx) => {
            console.log(`${idx + 1}. ${book.getInfo()}`);
        });
    }

   updateBookById(id: number, newTitle: string, newAuthor: string): boolean {
    const book = this.books.find(b => b.id === id);
    if (book) {
        book.setInfo(newTitle, newAuthor);
        return true;
    }
    return false;
}
}

const bookk1 = new Book2("Dế Mèn Phiêu Lưu Ký", "Tô Hoài", 1);
const bookk2 = new Book2("Harry Potter", "J.K. Rowling", 2);
const bookk3 = new Book2("Đắc Nhân Tâm", "Dale Carnegie", 3);
const bookk4 = new Book2("Tuổi Trẻ Đáng Giá Bao Nhiêu", "Rosie Nguyễn", 4);
const bookk5 = new Book2("Nhà Giả Kim", "Paulo Coelho", 5);

const libraryy = new Library2();
libraryy.addBook(bookk1);
libraryy.addBook(bookk2);
libraryy.addBook(bookk3);
libraryy.addBook(bookk4);
libraryy.addBook(bookk5);


libraryy.updateBookById(3, "Sach moi", "Dale Carnegie");


libraryy.showBooks();

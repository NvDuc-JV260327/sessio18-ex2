let subjects = [];
function printf() {
    for(let i = 0; i < subjects.length; i++) {
        console.log(`${i+1}. ${subjects[i].name}\n\nComplete: ${subjects[i].complete}`);  
    }
}
let select;
while(select !== 'E') {
    select = prompt(`Lựa chọn:
    C: Nhập khóa học và cập nhật trạng thái khóa học
    R: Xem thông tin khóa học và trạng thái
    U: Cập nhật lại trạng thái khóa học theo vị trí
    D: Xóa thông tin của khóa học
    E: Thoát
    `);
    if(select === 'C' || select === 'c') {
        let subject = {
            name: prompt('Nhập tên khóa học'),
            complete: prompt('Trạng thái hoàn thành(true, false')
        };
        subjects.push(subject);
        printf();
        console.log('--------------------');
        
    } else if(select === 'r' || select === 'R') {
        if(subjects.length === 0) {
            console.log('Chưa có khóa học nào');
        } else {
            printf();
            console.log('--------------------');
        }
    } else if(select === 'u' || select === 'U') {
        let change = +prompt('Nhập vị trí khóa học cần cập nhật:');
        if(change <= 0 || change > subjects.length) {
            console.log('Khóa học không tồn tại');
        } else {
            console.log('Cập nhật thông tin khóa này:');
            console.log(subjects[change-1]);
            subjects[change-1].name = prompt('Cập nhật tên:');
            subjects[change-1].complete = prompt('Cập nhật trạng thái:'); 
            console.log(`Đã cập nhật lại thông tin khóa ${subjects[change-1].name}`);
            printf();
            console.log('--------------------');
        };
    } else if(select === 'd' || select === 'D') {
        let deleteSubject = +prompt('Nhập vị trí khóa học cần xóa');
        if(deleteSubject <= 0 || deleteSubject > subjects.length) {
            console.log('Khóa học không tồn tại');
        } else {
            subjects.splice(deleteSubject-1, 1);
            printf();
            console.log('--------------------');
        }
    } else if(select === 'e' || select === 'E') {
        console.log('Cảm ơn bạn đã đến với Rikkei Academy');
        break;
    } else {
        console.log('Lựa chọn không hợp lệ');
    }
}    

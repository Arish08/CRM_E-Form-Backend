FOR DATABASE FOLLOW THIS SCRIPT



CREATE TABLE FormCategories (
    CategoryID INT PRIMARY KEY IDENTITY(1,1),
    CategoryName NVARCHAR(100) NOT NULL
);
GO

CREATE TABLE FieldTypes (
    FieldTypeID INT PRIMARY KEY IDENTITY(1,1),
    TypeName NVARCHAR(50) NOT NULL
);
GO


CREATE TABLE FieldLibrary (
    FieldID INT PRIMARY KEY IDENTITY(1,1),
    Label NVARCHAR(150) NOT NULL,
    FieldTypeID INT NOT NULL,

    CONSTRAINT FK_FieldLibrary_FieldTypes
        FOREIGN KEY (FieldTypeID)
        REFERENCES FieldTypes(FieldTypeID)
);
GO

CREATE TABLE Forms (
    FormID INT PRIMARY KEY IDENTITY(1,1),
    Title NVARCHAR(200) NOT NULL,
    Description NVARCHAR(500) NULL,
    CategoryID INT NOT NULL,
    Status NVARCHAR(20) NOT NULL DEFAULT 'Draft',
    CreatedAt DATETIME2 NOT NULL DEFAULT GETDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETDATE(),

    CONSTRAINT FK_Forms_FormCategories
        FOREIGN KEY (CategoryID)
        REFERENCES FormCategories(CategoryID),

    CONSTRAINT CK_Forms_Status
        CHECK (Status IN ('Draft', 'Published', 'Archived'))
);
GO

CREATE TABLE FormFields (
    FormFieldID INT PRIMARY KEY IDENTITY(1,1),
    FormID INT NOT NULL,
    FieldID INT NOT NULL,
    IsRequired BIT NOT NULL DEFAULT 0,
    SortOrder INT NOT NULL,

    CONSTRAINT FK_FormFields_Forms
        FOREIGN KEY (FormID)
        REFERENCES Forms(FormID)
        ON DELETE CASCADE,

    CONSTRAINT FK_FormFields_FieldLibrary
        FOREIGN KEY (FieldID)
        REFERENCES FieldLibrary(FieldID)
);
GO


INSERT INTO FormCategories (CategoryName)
VALUES
('Credit Card'),
('Loan'),
('Service Request'),
('Debit Card');
GO


INSERT INTO FieldTypes (TypeName)
VALUES
('Text'),
('Number'),
('Email'),
('Date'),
('Textarea');
GO

INSERT INTO FieldLibrary (Label, FieldTypeID)
VALUES
('Full Name', 1),
('CNIC', 1),
('Email Address', 3),
('Phone Number', 1),
('Date of Birth', 4),
('Monthly Income', 2),
('Address', 5),
('Account Number', 1),
('Branch Code', 1),
('Reason for Request', 5);
GO

INSERT INTO Forms (Title, Description, CategoryID)
VALUES
('Credit Card Request Form', 'Used to onboard new credit card requests', 1);
GO

INSERT INTO FormFields (FormID, FieldID, IsRequired, SortOrder)
VALUES
(1, 1, 1, 0), 
(1, 2, 1, 1),   
(1, 3, 1, 2),   
(1, 4, 0, 3);   
GO

/* =========================================================
   16. GET SAVED FORM WITH ITS FIELDS
========================================================= */

SELECT
    f.FormID,
    f.Title,
    f.Description,
    f.Status,
    fc.CategoryName,
    ff.FormFieldID,
    fl.FieldID,
    fl.Label,
    ft.TypeName,
    ff.IsRequired,
    ff.SortOrder
FROM Forms f
INNER JOIN FormCategories fc
    ON f.CategoryID = fc.CategoryID
INNER JOIN FormFields ff
    ON f.FormID = ff.FormID
INNER JOIN FieldLibrary fl
    ON ff.FieldID = fl.FieldID
INNER JOIN FieldTypes ft
    ON fl.FieldTypeID = ft.FieldTypeID
WHERE f.FormID = 1
ORDER BY ff.SortOrder;
GO



INSERT INTO Forms (Title, Description, CategoryID, Status)
VALUES
('Bad Status Test', 'This should fail', 1, 'Pending');
GO

INSERT INTO FieldLibrary (Label, FieldTypeID)
VALUES
('Invalid Field Type Test', 999);
GO


/* =========================================================
   17. LIST ALL FORMS
========================================================= */

SELECT
    f.FormID,
    f.Title,
    f.Description,
    fc.CategoryName,
    f.Status,
    f.CreatedAt,
    f.UpdatedAt
FROM Forms f
INNER JOIN FormCategories fc
    ON f.CategoryID = fc.CategoryID
ORDER BY f.CreatedAt DESC;
GO
SELECT *
FROM FormFields
WHERE FormID = 1;
GO

-- Delete form
DELETE FROM Forms
WHERE FormID = 1;
GO

-- Check after delete
SELECT *
FROM FormFields
WHERE FormID = 1;
GO

-- FieldLibrary should still exist
SELECT *
FROM FieldLibrary;
GO

INSERT INTO FormCategories (CategoryName)
VALUES
('Complain Feedback')


